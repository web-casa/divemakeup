# Dive Makeup Design System (`深水 / 浅水`)

## 1. Direction

Dive Makeup is an everyday desktop AI companion on **MyGo v1.0 Native GPU UI**. The interface is water: deep in the dark theme (深水), shallow in the light one (浅水). 小潜 (Xiaoqian), a small round diver with an orange mask and snorkel, lives in it and shows what the assistant is doing.

- **Say it, watch it happen.** Everyday language first; model routing, CLI bridges, local runtimes and key vaults stay behind one disclosure.
- **Honest live progress.** Only real completed steps plus the current one (`第 N 步`) and an instant Stop. Never a made-up total.
- **One strong action per view.** `CTA` is the only high-contrast fill. `Accent` marks selection, focus and the microphone.
- **Mood is never told by the face alone.** Every mascot state comes with a text label.
- **Motion with restraint.** Waves and mascot freeze under OS or in-app Reduce Motion; the water still shows the microphone level.

## 2. Tokens (`internal/ui/theme.go`)

| Token | Light (浅水) | Dark (深水) | Role |
| --- | --- | --- | --- |
| `Canvas` / `Sidebar` | `#E6F5F7` / `#D9F0F3` | `#063A50` / `#052F42` | Window ground, navigation |
| `Surface` / `SurfaceSubtle` / `SurfaceHover` | `#F4FCFD` / `#DFF2F5` / `#CDEAEE` | `#0B4A61` / `#17566C` / `#1F6279` | Cards, recessed tracks, hover |
| `Border` / `BorderDivider` | `#BDDFE4` / `#D3EBEF` | `#24637A` / `#1C5469` | Hairlines |
| `InkPrimary` / `InkSecondary` / `InkMuted` | `#063A50` / `#1F4E5E` / `#2F5D6B` | `#FFFFFF` / `#D3EFF2` / `#B9DAE1` | Text |
| `CTA` | `#063A50` | `#FFFFFF` | The primary action, Send, Stop |
| `Accent` / `Signal` | `#075A70` | `#A4EBEF` | Selection, focus, microphone |
| `OnPrimary` | `#FFFFFF` | `#063A50` | Ink on `CTA` and `Accent` |
| `Status OK / Warn / Danger` | `#0B5F41` / `#7A4300` / `#B42318` | `#8FF0C4` / `#FFD08A` / `#FFC9C3` | Always with text and a dot |
| Waves, back / front (`voice_sea.go`) | `#BFE9EE` / `#A5DFE6` | `#146577` / `#0F5567` | Island water; text sits on both |

`Theme.Accent` in the dark theme is `#22A5B7`, not `Accent`: MyGo switches draw a white knob on it.
Labels on a primary pill use `tokOnPrimary`, never a fixed white.

## 3. Floating island (`livebar.go`, `voice_sea.go`, `orb.go`)

The capsule is 44 high with 22 radius on every OS. The window is 12 taller: 小潜's head and snorkel stick out above the capsule. Painting order is surface, back wave, 小潜, front wave, rim, then text and buttons. The window is flush with the capsule, so the rim replaces a drop shadow.

| State | Water | 小潜 | Right button |
| --- | --- | --- | --- |
| Idle | Calm | Content | Microphone (`Accent`) |
| Listening | Rises and follows the real microphone level | Wide-eyed | Send (`CTA`) |
| Thinking / executing | Calm, a light runs along the bottom edge | Looks up / at the work | Stop (`CTA`), `第 N 步` beside the stage text |
| Paused / stopped | Calm | Asleep, faded | Microphone |

Clicking 小潜 collapses the island to a 44×44 drop. Drag dots show on hover.

## 4. Other surfaces

1. **Task Panel (`quickinput.go`)**: command bar, live step list with an accent bar on the current step, recent tasks, compact footer.
   - The gear opens Quick Settings (`quick_settings.go`) under the bar. Its first page is four cards on the glass panel (the AI, what it may do, how it lives on this computer, More). Each line has a glyph, a name and its value or control against the same right edge; hairlines inside a card start where the names start. Selectors have no border, and the chosen segment is the only raised or tinted part. The drawer has exactly one scroll container per page (`renderQSScroll`); never nest another. The window height per page is declared in code, so a new row needs its height there; `quick_settings_layout_test.go` checks the first page in all eight languages and every safety mode.
2. **Control Center (`settings.go`)**: three sections, `AI 与语音`, `安全与权限`, `通用`.
   - The page and footer columns are at most 804 wide and centered; wider windows add margin, not line length.
   - Two still swells of island water close the sidebar, with the mode switch floating on them.
   - Practice rows show each sheet in miniature. About opens with a still underwater scene.
   - The footer's Save is the only filled button on a page without its own primary action.
3. **Onboarding (`onboarding.go`, `onboarding_sea.go`)**: `1 授权` → `2 连接 AI` → `3 试一句`, told as a dive.
   - A painted water scene tops the welcome, permission, practice and finish pages (`onboarding_sea.go`). Welcome is the surface: sun by day, moon and stars in the dark theme, an island, a boat, three swells and 小潜 half in the water. Permission and practice are under water with light rays, fish and kelp; the last page reaches the seabed. The scene takes the height the page below leaves free, between a floor and a cap per step, so it never causes scrolling. It carries no text, is hidden from accessibility and stands still under Reduce Motion. The four-row permission page drops it.
   - The page below the scene is sized from its content first (`Basis(MaxContent)`); without that a flex item with `Grow` starts from zero and the scene takes its space.
   - Practice rows carry an icon that becomes a check once tried.
   - Choose AI: one recommended card, then three rows. Its pages show 小潜 beside the heading; the face follows the verification (thinking, worried, happy) and the status line says the same in words.
   - The verification result sits directly under the key field.
4. **Isolated Approval (`cmd/dive-approval`)**: keeps its own dark slate and amber identity, on purpose, so overlays can never spoof it.

## 5. Assets (`internal/ui/assets`)

The three practice sheets (coffee workshop poster, podcast desk, travel expense form) are original vector drawings with 小潜, painted on the sandbox's 1280×720 canvas so graded targets sit where annotations land (`sandbox_art.go`); they keep the same colors in both themes. Sheet fields are named, never diagnosed: the guidance says what is wrong. Headlines end above the label of the first target. Navigation icons are monochrome vector SVG (`assets.go`). The `onb-*` and `empty-*` 3D bitmaps from the v0.9.0 design are still embedded but no screen draws them.

**Brand mark.** The app icon is 小潜 half in shallow water with two bubbles (`scripts/gen_icons.go`, `packaging/assets/logo*.svg`); at 32 px and below it drops the water line and bubbles and draws a larger face. The tray glyph is the same head as a one-color silhouette with the mask cut out. `cmd/dive-approval` keeps the earlier ring-and-cursor icon on purpose.

## 6. Accessibility, Motion & Security Invariants

- All Light & Dark token pairs verified ≥ 4.5:1 WCAG AA via `TestDesignTokensWCAGContrastAndMinFontSize` and `TestVoiceSeaInkContrast`.
- Transparent floating windows keep `A == 0` at corner pixels via `TestTransparentWindowsEmitTrueZeroAlphaAndIdleOverlayHidden`.
- Full 8-language coverage (`zh`, `zh-TW`, `en`, `ja`, `ko`, `de`, `es`, `fr`) enforced by `TestI18nGate_*` and `TestV090_All8LocalesDictionaryCompleteAndNoEnglishLeaks`.
- All `AGENTS.md` boundaries (Zero-MyGo core, M1 read-only AST gates, `SetContentProtection(true)` + capture exclusion, UI main-thread Signal writes, isolated `cmd/dive-approval`) remain intact.
