package ui

import (
	"bytes"
	"image"
	"image/color"
	"image/png"
	"math"
	"strings"

	"github.com/egoist/mygo"
)

// TrayState describes honest live application status rendered at the top of the native tray menu.
type TrayState struct {
	Lang                  Language
	AIConfigured          bool
	AISummary             string
	NeedsPermissionAction bool
	Busy                  bool
	ExecTaskRunning       bool
	ExecTaskPhaseLabel    string
	SessionCostSummary    string
	LiveBarVisible        *bool // Optional: nil preserves legacy dual Show/Hide items; non-nil shows only the active toggle.
	ShortcutLabel         string
	OnOpenSetup           func()
	OnFixPermissions      func()
	OnOpenQuickSettings   func()
}

// TrayCallbacks wires localized system-tray menu choices back to the UI main thread.
type TrayCallbacks struct {
	OnShowLiveBar    func()
	OnHideLiveBar    func()
	OnStartLive      func()
	OnTogglePTT      func()
	OnInterrupt      func()
	OnStopSession    func()
	OnOpenSettings   func()
	OnOpenOnboarding func()
	OnOpenReplay     func()
	OnOpenAbout      func()
	OnQuit           func()
}

// The tray glyph is 小潜 as a silhouette, in the mascot's 118-unit square: round head and snorkel,
// the mask cut out as a visor with two eyes (packaging/assets/logo-monochrome.svg).
var traySnorkel = [][2]float64{{103, 62}, {103, 18}, {101, 12}, {97, 10}, {92, 9}}

// trayGlyph reports whether the point (x, y) of the mascot square is inked.
func trayGlyph(x, y float64) bool {
	for _, eye := range [2]float64{42, 66} {
		if math.Hypot(x-eye, y-50) <= 8.5 {
			return true
		}
	}
	// Visor: a rounded rectangle from (20,32), 68×36, radius 18.
	qx, qy := math.Abs(x-54)-34+18, math.Abs(y-50)-18+18
	if math.Hypot(math.Max(qx, 0), math.Max(qy, 0))+math.Min(math.Max(qx, qy), 0)-18 <= 0 {
		return false
	}
	if math.Hypot(x-54, y-62) <= 46 {
		return true
	}
	for i := 1; i < len(traySnorkel); i++ {
		a, b := traySnorkel[i-1], traySnorkel[i]
		ex, ey := b[0]-a[0], b[1]-a[1]
		t := clamp01(((x-a[0])*ex + (y-a[1])*ey) / (ex*ex + ey*ey))
		if math.Hypot(x-a[0]-ex*t, y-a[1]-ey*t) <= 6 {
			return true
		}
	}
	return false
}

// GenerateTrayIconPNG draws Dive Makeup's 32x32 Retina (16x16pt @2x) monochrome template PNG icon,
// suitable for MyGo TrayOptions{IconIsTemplate: true} on macOS light/dark menu bars and Windows taskbars.
func GenerateTrayIconPNG() ([]byte, error) {
	const (
		size  = 32
		ss    = 4
		scale = 106.0 / 31 // mascot units a pixel
	)
	img := image.NewNRGBA(image.Rect(0, 0, size, size))

	for y := 0; y < size; y++ {
		for x := 0; x < size; x++ {
			cov := 0.0
			for sy := 0; sy < ss; sy++ {
				for sx := 0; sx < ss; sx++ {
					u := 57 + (float64(x)+(float64(sx)+0.5)/ss-size/2)*scale
					v := 57 + (float64(y)+(float64(sy)+0.5)/ss-size/2)*scale
					if trayGlyph(u, v) {
						cov++
					}
				}
			}
			alpha := cov / float64(ss*ss)
			if alpha > 0 {
				img.SetNRGBA(x, y, color.NRGBA{A: uint8(math.Round(alpha * 255))})
			}
		}
	}
	var buf bytes.Buffer
	if err := png.Encode(&buf, img); err != nil {
		return nil, err
	}
	return buf.Bytes(), nil
}

func clamp01(v float64) float64 {
	if v < 0 {
		return 0
	}
	if v > 1 {
		return 1
	}
	return v
}

// BuildTrayMenuWithState builds an honest, state-aware native tray menu:
//   - Never claims "Ready" when AIConfigured is false (surfaces amber warning + setup action at top).
//   - Promotes Stop to top when Busy is true.
//   - Promotes Fix Permissions to top when NeedsPermissionAction is true.
//   - Displays the exact unified ShortcutLabel matching Quick Settings.
func BuildTrayMenuWithState(st TrayState, cb TrayCallbacks) *mygo.Menu {
	c := copyFor(st.Lang)
	v := v070For(st.Lang)
	summary := strings.TrimSpace(st.AISummary)
	shortcut := strings.TrimSpace(st.ShortcutLabel)

	openSetup := func() {
		switch {
		case st.OnOpenSetup != nil:
			st.OnOpenSetup()
		case cb.OnOpenOnboarding != nil:
			cb.OnOpenOnboarding()
		case cb.OnOpenSettings != nil:
			cb.OnOpenSettings()
		}
	}
	fixPerms := func() {
		if st.OnFixPermissions != nil {
			st.OnFixPermissions()
			return
		}
		if cb.OnOpenSettings != nil {
			cb.OnOpenSettings()
		}
	}

	items := make([]*mygo.MenuItem, 0, 20)

	// 1. Honest top status readout (never lies "Ready" when AI is unconfigured).
	execPhase := strings.TrimSpace(st.ExecTaskPhaseLabel)
	switch {
	case execPhase != "":
		items = append(items, &mygo.MenuItem{
			ID:       "status_summary",
			Label:    execPhase,
			Disabled: true,
		})
	case !st.AIConfigured:
		items = append(items, &mygo.MenuItem{
			ID:    "status_summary",
			Label: v.TrayStatusAINotSetUp,
			Click: func(_ *mygo.MenuItem, _ *mygo.Window) { openSetup() },
		})
	case st.Busy:
		lbl := v.TrayStatusWorking
		if summary != "" {
			lbl += " · " + summary
		}
		items = append(items, &mygo.MenuItem{
			ID:       "status_summary",
			Label:    lbl,
			Disabled: true,
		})
	case st.NeedsPermissionAction:
		items = append(items, &mygo.MenuItem{
			ID:    "status_summary",
			Label: v.TrayStatusPermsNeeded,
			Click: func(_ *mygo.MenuItem, _ *mygo.Window) { fixPerms() },
		})
	default:
		lbl := v.TrayStatusReady
		if summary != "" {
			lbl = "● " + summary
		}
		items = append(items, &mygo.MenuItem{
			ID:       "status_summary",
			Label:    lbl,
			Disabled: true,
		})
	}
	if costSum := strings.TrimSpace(st.SessionCostSummary); costSum != "" {
		items = append(items, &mygo.MenuItem{
			ID:       "session_cost",
			Label:    v0710Label(st.Lang, "cost_tray_prefix") + ": " + costSum,
			Disabled: true,
		})
	}

	// 2. Context-promoted top action items.
	if st.Busy || st.ExecTaskRunning {
		items = append(items, &mygo.MenuItem{
			ID:    "busy_stop",
			Label: v.TrayStopCurrentTask,
			Click: func(_ *mygo.MenuItem, _ *mygo.Window) {
				if cb.OnInterrupt != nil {
					cb.OnInterrupt()
					return
				}
				if cb.OnStopSession != nil {
					cb.OnStopSession()
				}
			},
		})
	}
	if st.NeedsPermissionAction {
		items = append(items, &mygo.MenuItem{
			ID:    "fix_permissions",
			Label: v.TrayFixPerms,
			Click: func(_ *mygo.MenuItem, _ *mygo.Window) { fixPerms() },
		})
	}

	items = append(items, &mygo.MenuItem{Type: mygo.MenuItemSeparator})

	showItem := &mygo.MenuItem{
		ID:    "show_livebar",
		Label: c.TrayShowLiveBar,
		Badge: shortcut,
		Click: func(_ *mygo.MenuItem, _ *mygo.Window) {
			if cb.OnShowLiveBar != nil {
				cb.OnShowLiveBar()
			}
		},
	}
	hideItem := &mygo.MenuItem{
		ID:    "hide_livebar",
		Label: c.TrayHideLiveBar,
		Badge: shortcut,
		Click: func(_ *mygo.MenuItem, _ *mygo.Window) {
			if cb.OnHideLiveBar != nil {
				cb.OnHideLiveBar()
			}
		},
	}
	if st.LiveBarVisible == nil {
		hideItem.Badge = ""
		items = append(items, showItem, hideItem)
	} else if *st.LiveBarVisible {
		items = append(items, hideItem)
	} else {
		items = append(items, showItem)
	}
	if st.OnOpenQuickSettings != nil {
		items = append(items, &mygo.MenuItem{
			ID:    "open_quick_settings",
			Label: v.TrayQuickSettings,
			Click: func(_ *mygo.MenuItem, _ *mygo.Window) {
				st.OnOpenQuickSettings()
			},
		})
	}

	items = append(items,
		&mygo.MenuItem{
			ID:    "start_live",
			Label: c.TrayStartLive,
			Click: func(_ *mygo.MenuItem, _ *mygo.Window) {
				if cb.OnStartLive != nil {
					cb.OnStartLive()
				}
			},
		},
		&mygo.MenuItem{
			ID:    "toggle_ptt",
			Label: c.TrayTogglePTT,
			Click: func(_ *mygo.MenuItem, _ *mygo.Window) {
				if cb.OnTogglePTT != nil {
					cb.OnTogglePTT()
				}
			},
		},
		&mygo.MenuItem{
			ID:    "interrupt_reply",
			Label: c.TrayInterrupt,
			Click: func(_ *mygo.MenuItem, _ *mygo.Window) {
				if cb.OnInterrupt != nil {
					cb.OnInterrupt()
				}
			},
		},
		&mygo.MenuItem{
			ID:    "stop_session",
			Label: c.TrayStopSession,
			Click: func(_ *mygo.MenuItem, _ *mygo.Window) {
				if cb.OnStopSession != nil {
					cb.OnStopSession()
				}
			},
		},
		&mygo.MenuItem{Type: mygo.MenuItemSeparator},
		&mygo.MenuItem{
			ID:    "open_settings",
			Label: c.TrayOpenSettings,
			Click: func(_ *mygo.MenuItem, _ *mygo.Window) {
				if cb.OnOpenSettings != nil {
					cb.OnOpenSettings()
				}
			},
		},
		&mygo.MenuItem{
			ID:    "open_onboarding",
			Label: c.TrayOpenOnboarding,
			Click: func(_ *mygo.MenuItem, _ *mygo.Window) {
				if cb.OnOpenOnboarding != nil {
					cb.OnOpenOnboarding()
				}
			},
		},
		&mygo.MenuItem{
			ID:    "open_replay",
			Label: c.TrayOpenReplay,
			Click: func(_ *mygo.MenuItem, _ *mygo.Window) {
				if cb.OnOpenReplay != nil {
					cb.OnOpenReplay()
				}
			},
		},
		&mygo.MenuItem{
			ID:    "open_about",
			Label: c.TrayOpenAbout,
			Click: func(_ *mygo.MenuItem, _ *mygo.Window) {
				if cb.OnOpenAbout != nil {
					cb.OnOpenAbout()
				}
			},
		},
		&mygo.MenuItem{Type: mygo.MenuItemSeparator},
		&mygo.MenuItem{
			ID:    "quit",
			Label: c.TrayQuit,
			Click: func(_ *mygo.MenuItem, _ *mygo.Window) {
				if cb.OnQuit != nil {
					cb.OnQuit()
				}
			},
		},
	)
	return mygo.NewMenu(items)
}

// RefreshTrayMenu rebuilds and installs the state-aware tray menu, tooltip, and menu bar title on tray.
func RefreshTrayMenu(tray *mygo.Tray, st TrayState, cb TrayCallbacks) *mygo.Menu {
	menu := BuildTrayMenuWithState(st, cb)
	if tray == nil {
		return menu
	}
	tray.SetMenu(menu)
	tray.SetToolTip(trayToolTipForState(st))
	tray.SetTitle(trayTitleForState(st))
	return menu
}

// BuildTrayMenu constructs the localized native menu attached to Dive Makeup's system tray icon.
func BuildTrayMenu(lang Language, cb TrayCallbacks) *mygo.Menu {
	c := copyFor(lang)
	return mygo.NewMenu([]*mygo.MenuItem{
		{
			ID:    "show_livebar",
			Label: c.TrayShowLiveBar,
			Click: func(_ *mygo.MenuItem, _ *mygo.Window) {
				if cb.OnShowLiveBar != nil {
					cb.OnShowLiveBar()
				}
			},
		},
		{
			ID:    "hide_livebar",
			Label: c.TrayHideLiveBar,
			Click: func(_ *mygo.MenuItem, _ *mygo.Window) {
				if cb.OnHideLiveBar != nil {
					cb.OnHideLiveBar()
				}
			},
		},
		{
			ID:    "start_live",
			Label: c.TrayStartLive,
			Click: func(_ *mygo.MenuItem, _ *mygo.Window) {
				if cb.OnStartLive != nil {
					cb.OnStartLive()
				}
			},
		},
		{
			ID:    "toggle_ptt",
			Label: c.TrayTogglePTT,
			Click: func(_ *mygo.MenuItem, _ *mygo.Window) {
				if cb.OnTogglePTT != nil {
					cb.OnTogglePTT()
				}
			},
		},
		{
			ID:    "interrupt_reply",
			Label: c.TrayInterrupt,
			Click: func(_ *mygo.MenuItem, _ *mygo.Window) {
				if cb.OnInterrupt != nil {
					cb.OnInterrupt()
				}
			},
		},
		{
			ID:    "stop_session",
			Label: c.TrayStopSession,
			Click: func(_ *mygo.MenuItem, _ *mygo.Window) {
				if cb.OnStopSession != nil {
					cb.OnStopSession()
				}
			},
		},
		{Type: mygo.MenuItemSeparator},
		{
			ID:    "open_settings",
			Label: c.TrayOpenSettings,
			Click: func(_ *mygo.MenuItem, _ *mygo.Window) {
				if cb.OnOpenSettings != nil {
					cb.OnOpenSettings()
				}
			},
		},
		{
			ID:    "open_onboarding",
			Label: c.TrayOpenOnboarding,
			Click: func(_ *mygo.MenuItem, _ *mygo.Window) {
				if cb.OnOpenOnboarding != nil {
					cb.OnOpenOnboarding()
				}
			},
		},
		{
			ID:    "open_replay",
			Label: c.TrayOpenReplay,
			Click: func(_ *mygo.MenuItem, _ *mygo.Window) {
				if cb.OnOpenReplay != nil {
					cb.OnOpenReplay()
				}
			},
		},
		{
			ID:    "open_about",
			Label: c.TrayOpenAbout,
			Click: func(_ *mygo.MenuItem, _ *mygo.Window) {
				if cb.OnOpenAbout != nil {
					cb.OnOpenAbout()
				}
			},
		},
		{Type: mygo.MenuItemSeparator},
		{
			ID:    "quit",
			Label: c.TrayQuit,
			Click: func(_ *mygo.MenuItem, _ *mygo.Window) {
				if cb.OnQuit != nil {
					cb.OnQuit()
				}
			},
		},
	})
}

// BuildDockMenu constructs the macOS Dock right-click menu so users can always restore a hidden LiveBar
// or open Control Center / About straight from the Dock icon.
func BuildDockMenu(lang Language, cb TrayCallbacks) *mygo.Menu {
	c := copyFor(lang)
	return mygo.NewMenu([]*mygo.MenuItem{
		{
			ID:    "dock_show_livebar",
			Label: c.TrayShowLiveBar,
			Click: func(_ *mygo.MenuItem, _ *mygo.Window) {
				if cb.OnShowLiveBar != nil {
					cb.OnShowLiveBar()
				}
			},
		},
		{
			ID:    "dock_hide_livebar",
			Label: c.TrayHideLiveBar,
			Click: func(_ *mygo.MenuItem, _ *mygo.Window) {
				if cb.OnHideLiveBar != nil {
					cb.OnHideLiveBar()
				}
			},
		},
		{Type: mygo.MenuItemSeparator},
		{
			ID:    "dock_open_settings",
			Label: c.TrayOpenSettings,
			Click: func(_ *mygo.MenuItem, _ *mygo.Window) {
				if cb.OnOpenSettings != nil {
					cb.OnOpenSettings()
				}
			},
		},
		{
			ID:    "dock_open_about",
			Label: c.TrayOpenAbout,
			Click: func(_ *mygo.MenuItem, _ *mygo.Window) {
				if cb.OnOpenAbout != nil {
					cb.OnOpenAbout()
				}
			},
		},
	})
}

// BuildAppMenu constructs the native OS application menu bar (App, Edit with standard Copy/Paste roles,
// and Window with Show/Hide LiveBar accelerator CmdOrCtrl+Shift+L) so users always have native recovery and editing.
func BuildAppMenu(lang Language, cb TrayCallbacks) *mygo.Menu {
	return BuildAppMenuWithVisibility(lang, nil, cb)
}

// BuildAppMenuWithVisibility builds the native OS application menu bar where the Window submenu
// displays a single state-accurate Show or Hide LiveBar toggle when liveBarVisible is non-nil
// (preserving legacy dual items when liveBarVisible is nil).
func BuildAppMenuWithVisibility(lang Language, liveBarVisible *bool, cb TrayCallbacks) *mygo.Menu {
	c := copyFor(lang)
	winShowItem := &mygo.MenuItem{
		ID:          "win_show_livebar",
		Label:       c.TrayShowLiveBar,
		Accelerator: "CmdOrCtrl+Shift+L",
		Click: func(_ *mygo.MenuItem, _ *mygo.Window) {
			if cb.OnShowLiveBar != nil {
				cb.OnShowLiveBar()
			}
		},
	}
	winHideItem := &mygo.MenuItem{
		ID:          "win_hide_livebar",
		Label:       c.TrayHideLiveBar,
		Accelerator: "CmdOrCtrl+Shift+L",
		Click: func(_ *mygo.MenuItem, _ *mygo.Window) {
			if cb.OnHideLiveBar != nil {
				cb.OnHideLiveBar()
			}
		},
	}
	winItems := make([]*mygo.MenuItem, 0, 5)
	if liveBarVisible == nil {
		winHideItem.Accelerator = ""
		winItems = append(winItems, winShowItem, winHideItem)
	} else if *liveBarVisible {
		winItems = append(winItems, winHideItem)
	} else {
		winItems = append(winItems, winShowItem)
	}
	winItems = append(winItems,
		&mygo.MenuItem{Type: mygo.MenuItemSeparator},
		&mygo.MenuItem{
			ID:    "win_open_onboarding",
			Label: c.TrayOpenOnboarding,
			Click: func(_ *mygo.MenuItem, _ *mygo.Window) {
				if cb.OnOpenOnboarding != nil {
					cb.OnOpenOnboarding()
				}
			},
		},
		&mygo.MenuItem{
			ID:    "win_open_replay",
			Label: c.TrayOpenReplay,
			Click: func(_ *mygo.MenuItem, _ *mygo.Window) {
				if cb.OnOpenReplay != nil {
					cb.OnOpenReplay()
				}
			},
		},
	)
	return mygo.NewMenu([]*mygo.MenuItem{
		{
			ID:    "menu_app",
			Label: c.AppTitle,
			Submenu: []*mygo.MenuItem{
				{
					ID:    "app_about",
					Label: c.TrayOpenAbout,
					Click: func(_ *mygo.MenuItem, _ *mygo.Window) {
						if cb.OnOpenAbout != nil {
							cb.OnOpenAbout()
						}
					},
				},
				{Type: mygo.MenuItemSeparator},
				{
					ID:          "app_settings",
					Label:       c.TrayOpenSettings,
					Accelerator: "CmdOrCtrl+,",
					Click: func(_ *mygo.MenuItem, _ *mygo.Window) {
						if cb.OnOpenSettings != nil {
							cb.OnOpenSettings()
						}
					},
				},
				{Type: mygo.MenuItemSeparator},
				{Role: mygo.RoleHide},
				{Role: mygo.RoleHideOthers},
				{Role: mygo.RoleUnhide},
				{Type: mygo.MenuItemSeparator},
				{
					ID:          "app_quit",
					Label:       c.TrayQuit,
					Accelerator: "CmdOrCtrl+Q",
					Click: func(_ *mygo.MenuItem, _ *mygo.Window) {
						if cb.OnQuit != nil {
							cb.OnQuit()
						}
					},
				},
			},
		},
		{
			ID:    "menu_edit",
			Label: c.MenuEdit,
			Submenu: []*mygo.MenuItem{
				{Role: mygo.RoleUndo},
				{Role: mygo.RoleRedo},
				{Type: mygo.MenuItemSeparator},
				{Role: mygo.RoleCut},
				{Role: mygo.RoleCopy},
				{Role: mygo.RolePaste},
				{Role: mygo.RoleSelectAll},
			},
		},
		{
			ID:      "menu_window",
			Label:   c.MenuWindow,
			Submenu: winItems,
		},
	})
}

func trayTitleForState(st TrayState) string {
	lbl := strings.TrimSpace(st.ExecTaskPhaseLabel)
	if lbl == "" {
		return ""
	}
	return " " + lbl
}

func trayToolTipForState(st TrayState) string {
	c := copyFor(st.Lang)
	v := v070For(st.Lang)
	base := c.TrayTooltip
	if lbl := strings.TrimSpace(st.ExecTaskPhaseLabel); lbl != "" && st.ExecTaskRunning {
		base = lbl
	} else {
		switch {
		case !st.AIConfigured:
			base = v.TrayTooltipAINotSetUp
		case st.Busy:
			base = v.TrayTooltipWorking
		case st.NeedsPermissionAction:
			base = v.TrayTooltipPermsNeeded
		}
	}
	if costSum := strings.TrimSpace(st.SessionCostSummary); costSum != "" {
		return base + " · " + costSum
	}
	return base
}

func buildTrayOptionsWithState(st TrayState, iconPNG []byte, cb TrayCallbacks) mygo.TrayOptions {
	return mygo.TrayOptions{
		ID:             "com.webcasa.divemakeup.tray",
		Icon:           iconPNG,
		IconIsTemplate: true,
		ToolTip:        trayToolTipForState(st),
		Menu:           BuildTrayMenuWithState(st, cb),
	}
}

// SetupTrayWithState initializes the Dive Makeup system tray icon directly with the honest,
// state-aware initial menu and tooltip (eliminating any first-frame legacy dual Show/Hide flicker).
func SetupTrayWithState(st TrayState, cb TrayCallbacks) (*mygo.Tray, error) {
	iconPNG, err := GenerateTrayIconPNG()
	if err != nil {
		return nil, err
	}
	tray, err := mygo.NewTray(buildTrayOptionsWithState(st, iconPNG, cb))
	if err != nil {
		return nil, err
	}
	tray.OnAppearanceChange(func() {
		_ = tray.SetIcon(iconPNG, true)
	})
	return tray, nil
}

// SetupTray initializes the Dive Makeup system tray icon using a Retina 32x32 template PNG and
// registers an OnAppearanceChange handler to re-apply the template icon cleanly when OS theme flips.
func SetupTray(lang Language, cb TrayCallbacks) (*mygo.Tray, error) {
	iconPNG, err := GenerateTrayIconPNG()
	if err != nil {
		return nil, err
	}
	c := copyFor(lang)
	tray, err := mygo.NewTray(mygo.TrayOptions{
		ID:             "com.webcasa.divemakeup.tray",
		Icon:           iconPNG,
		IconIsTemplate: true,
		ToolTip:        c.TrayTooltip,
		Menu:           BuildTrayMenu(lang, cb),
	})
	if err != nil {
		return nil, err
	}
	tray.OnAppearanceChange(func() {
		_ = tray.SetIcon(iconPNG, true)
	})
	return tray, nil
}
