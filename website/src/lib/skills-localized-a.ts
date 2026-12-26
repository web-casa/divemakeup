import type { LocalizedSkillCatalogMap } from './skills-i18n-types';

const EN_SKILLS: LocalizedSkillCatalogMap = {
  'blender-bevel-modifier-render': {
    title: 'Blender Bevel Modifier & Render',
    summary:
      'Add a Bevel modifier to your selected mesh, tune subdivision segments for smooth specular highlights, and launch a preview camera render.',
    appLabel: 'Blender',
    whenToUse:
      'Ideal when hard 3D edges look unnaturally sharp in viewport shading or test renders and you want clean, non-destructive beveled highlights.',
    triggerExample: 'Help me add a Bevel modifier in Blender with 3 segments and render a preview.',
    compatibility: 'Blender 3.6 / 4.x on macOS, Windows, or Linux (uses 2x zoom crop for dense icon sidebars).',
    prerequisites: [
      'Open a Blender scene with your target mesh visible in the 3D Viewport.',
      'Ensure a scene camera and basic lighting are set up if you plan to inspect the final render.',
    ],
    steps: [
      {
        title: 'Open Modifiers Tab',
        instruction:
          'Select your target mesh in the 3D Viewport, then click the blue wrench Modifiers icon on the vertical Properties icon strip.',
        cueLabel: 'Click the blue wrench (Modifiers) icon',
        verifyHint: 'Detects the Add Modifier button or a layout update in the Properties panel.',
      },
      {
        title: 'Add Bevel Modifier',
        instruction: 'Click Add Modifier > Generate > Bevel to attach a non-destructive bevel to the mesh.',
        cueLabel: 'Add Modifier → Generate → Bevel',
        verifyHint: 'Checks that the Bevel modifier card appears inside the right-hand panel.',
      },
      {
        title: 'Tune Bevel Segments',
        instruction:
          'Inside the Bevel card, set Segments to 3 (or choose 2 for lighter geometry, 4 for smoother edges) and inspect the softened highlights in the 3D Viewport.',
        cueLabel: 'Set Segments = 3 (range: 2–4)',
        verifyHint: 'Watches for mesh edge changes in the 3D Viewport or lets you confirm manually.',
      },
      {
        title: 'Render Image',
        instruction:
          'Open the top Render menu and click Render Image, or press F12, then wait for the Blender Render window to finish drawing.',
        cueLabel: 'Render → Render Image (F12)',
        verifyHint: 'Detects the Blender Render / Render Result window and waits until the frame settles.',
        shortcutMac: 'F12',
        shortcutWin: 'F12',
      },
    ],
  },

  'cloudflare-dashboard-dns-ssl-check': {
    title: 'Cloudflare DNS & SSL/TLS Check',
    summary:
      'Audit A/CNAME proxy status and verify that SSL/TLS encryption is set to Full (Strict) inside the Cloudflare Dashboard.',
    appLabel: 'Cloudflare Dashboard',
    whenToUse:
      'Use before launch or after DNS changes to confirm web records route through Cloudflare as intended and origin HTTPS certificates are strictly validated.',
    triggerExample: 'Check my Cloudflare DNS proxy status and make sure SSL/TLS is set to Full (Strict).',
    compatibility: 'Cloudflare Dashboard in Chrome, Safari, Edge, Firefox, Brave, or Arc on macOS, Windows, or Linux.',
    prerequisites: [
      'Sign in to the Cloudflare Dashboard and open the target domain zone.',
      'Avoid showing account IDs, API tokens, or origin IP addresses when sharing screenshots.',
    ],
    steps: [
      {
        title: 'Open DNS Records',
        instruction:
          'In the left zone sidebar, expand DNS and click Records to display your domain’s A, AAAA, and CNAME entries.',
        cueLabel: 'Open DNS → Records',
        verifyHint: 'Checks for Proxy status labels (Proxied / DNS only / CNAME) or page updates.',
      },
      {
        title: 'Verify Proxied A/CNAME Status',
        instruction:
          'Review each web A or CNAME record: orange cloud (Proxied) routes traffic through Cloudflare, while grey cloud (DNS only) bypasses the proxy.',
        cueLabel: 'Verify orange Proxied cloud on A/CNAME',
        verifyHint: 'Waits for the DNS records table to settle while you inspect each row.',
      },
      {
        title: 'Open SSL/TLS Overview',
        instruction:
          'Click SSL/TLS in the left sidebar and open Overview to check how Cloudflare encrypts connections to your origin server.',
        cueLabel: 'Open SSL/TLS → Overview',
        verifyHint: 'Checks for the encryption mode selector and overview content to load.',
      },
      {
        title: 'Confirm Full (Strict) Mode',
        instruction:
          'Verify the encryption mode is set to Full (Strict) so Cloudflare validates your origin certificate end-to-end. Avoid Flexible for HTTPS origins.',
        cueLabel: 'Confirm mode is Full (Strict)',
        verifyHint: 'Checks the Full (Strict) option label and confirms the panel has settled.',
      },
    ],
  },

  'davinci-resolve-subtitle-export': {
    title: 'DaVinci Resolve Subtitle Export',
    summary:
      'Switch to the Deliver page, choose the H.264 Master MP4 preset, turn on audio and subtitle export, and queue your final render.',
    appLabel: 'DaVinci Resolve',
    whenToUse:
      'Perfect for exporting a finished timeline with burned-in captions or a separate SRT/WebVTT subtitle track ready for publishing.',
    triggerExample: 'Walk me through exporting my DaVinci Resolve video as an MP4 with subtitles.',
    compatibility: 'DaVinci Resolve 18/19+ on macOS, Windows, or Linux (read-only guide mode).',
    prerequisites: [
      'Open your project timeline in DaVinci Resolve with an active, unmuted Subtitle track.',
      'Ensure you have enough free disk space in your chosen output folder.',
    ],
    steps: [
      {
        title: 'Open Deliver Page',
        instruction:
          'Click the Deliver rocket icon in the bottom navigation bar to open DaVinci Resolve’s export workspace.',
        cueLabel: 'Switch to Deliver page',
        verifyHint: 'Detects Render Settings and Add to Render Queue controls on the left panel.',
        shortcutMac: '⇧8',
        shortcutWin: 'Shift+8',
      },
      {
        title: 'Select H.264 Master MP4',
        instruction:
          'At the top of the left Render Settings pane, pick the H.264 Master preset and confirm Format is set to MP4.',
        cueLabel: 'Pick H.264 Master (MP4)',
        verifyHint: 'Checks for MP4 / H.264 Format labels and settings panel changes.',
      },
      {
        title: 'Check Audio & Subtitles',
        instruction:
          'Confirm Export Audio is checked, then scroll to Subtitle Settings, enable Export Subtitle, and select Burn into video or As a separate file (SRT/WebVTT).',
        cueLabel: 'Enable Audio & Subtitle export',
        verifyHint: 'Monitors checkbox updates in Render Settings or waits for your confirmation.',
      },
      {
        title: 'Add to Render Queue',
        instruction:
          'Double-check File Name and Location at the top of Render Settings, then click Add to Render Queue at the bottom-left to stage the job.',
        cueLabel: 'Click Add to Render Queue',
        verifyHint: 'Detects the new job card in the right-side Render Queue panel.',
      },
    ],
  },

  'docker-desktop-container-logs': {
    title: 'Docker Desktop Container Logs',
    summary:
      'Locate an exited or unhealthy container, read recent stdout/stderr logs from the bottom up, and verify port mappings and exit codes.',
    appLabel: 'Docker Desktop',
    whenToUse:
      'Use when a local container crashes right after startup, fails health checks, or stops responding on its expected localhost port.',
    triggerExample: 'Help me check why my container exited and verify its ports in Docker Desktop.',
    compatibility: 'Docker Desktop 4.x on macOS, Windows, or Linux (read-only guide mode).',
    prerequisites: [
      'Open Docker Desktop with the local Docker engine running.',
      'Avoid pasting raw environment variables or log lines that could contain API keys, tokens, or passwords.',
    ],
    steps: [
      {
        title: 'Open Containers View',
        instruction:
          'Click Containers in the left navigation sidebar to list all running, exited, and unhealthy containers.',
        cueLabel: 'Open Containers list',
        verifyHint: 'Detects table headers and status badges such as Running, Exited, or Status.',
      },
      {
        title: 'Select Exited/Unhealthy Container',
        instruction:
          'Find the container marked Exited or Unhealthy, glance at its Port(s) column, and click its name to open the detail view.',
        cueLabel: 'Click the Exited or Unhealthy container',
        verifyHint: 'Checks that the container detail tabs (Logs, Inspect, Exec, Files) appear.',
      },
      {
        title: 'Inspect Recent Logs',
        instruction:
          'Open the Logs tab and scroll to the newest lines at the bottom to spot startup errors, missing env vars, or port conflicts.',
        cueLabel: 'Review stdout/stderr errors in Logs',
        verifyHint: 'Waits for the Logs viewport to settle while you examine recent output.',
      },
      {
        title: 'Verify Port Mappings',
        instruction:
          'Switch to the Inspect tab to check host-to-container port bindings, volume mounts, and exit code. Keep secret environment values private.',
        cueLabel: 'Confirm port mappings in Inspect',
        verifyHint: 'Detects Ports, Mounts, or Network metadata inside the Inspect panel.',
      },
    ],
  },

  'excel-pivot-table-summary': {
    title: 'Excel PivotTable Summary',
    summary:
      'Turn any header-labeled table into a clean PivotTable on a new worksheet and map category and metric fields to Rows and Values.',
    appLabel: 'Microsoft Excel',
    whenToUse:
      'Great when you want quick totals, counts, or category breakdowns without writing nested SUMIFS formulas or altering raw rows.',
    triggerExample: 'Show me how to create a PivotTable summary from this table in Excel.',
    compatibility: 'Microsoft Excel 365 / 2021+ on macOS or Windows (read-only guide mode).',
    prerequisites: [
      'Open a workbook containing a clean table with column headers in the first row and no merged header cells.',
    ],
    steps: [
      {
        title: 'Click Inside Data Table',
        instruction:
          'Select any non-empty cell inside your labeled data range so Excel automatically detects the entire table.',
        cueLabel: 'Select a cell inside your data table',
        verifyHint: 'Detects cell focus change within the active worksheet grid.',
      },
      {
        title: 'Switch to Insert Tab',
        instruction: 'Click the Insert tab in the top Excel ribbon bar.',
        cueLabel: 'Open Insert ribbon tab',
        verifyHint: 'Checks that the PivotTable button becomes visible on the ribbon.',
        shortcutWin: 'Alt+N',
      },
      {
        title: 'Create PivotTable',
        instruction:
          'Click PivotTable at the far left of the Insert ribbon, confirm New Worksheet so source rows stay untouched, and click OK.',
        cueLabel: 'Click PivotTable and confirm OK',
        verifyHint: 'Detects the Create PivotTable dialog or the new PivotTable Fields pane.',
        shortcutWin: 'Alt+N, V',
      },
      {
        title: 'Assign Rows & Values',
        instruction:
          'In the right-side PivotTable Fields pane, drag your grouping/category column into Rows and your numeric metric column into Values.',
        cueLabel: 'Drag category to Rows & metric to Values',
        verifyHint: 'Watches for the generated summary table to appear on the worksheet.',
      },
    ],
  },

  'figma-auto-layout-export': {
    title: 'Figma Auto Layout & Export',
    summary:
      'Wrap a frame in Auto Layout, dial in a crisp PNG or SVG export scale, verify padding is unclipped, and save your asset.',
    appLabel: 'Figma',
    whenToUse:
      'Use when turning a loose group of UI layers into a responsive frame and exporting sharp 1x, 2x, or 3x assets for engineering or marketing.',
    triggerExample: 'Guide me to add Auto Layout and export this Figma frame as a 2x PNG.',
    compatibility: 'Figma Desktop or modern desktop browser on macOS, Windows, or Linux.',
    prerequisites: [
      'Open a Figma file where you have edit or export access to the target frame or layer group.',
    ],
    steps: [
      {
        title: 'Select Target Frame',
        instruction:
          'Click the frame or layer group on the canvas (or in the left Layers panel) that you want to organize with Auto Layout.',
        cueLabel: 'Select the frame or layers',
        verifyHint: 'Checks that Auto layout options appear in the right Design sidebar.',
      },
      {
        title: 'Apply Auto Layout',
        instruction:
          'In the right Design sidebar, click the plus (+) button next to Auto layout or press Shift+A, then tweak padding and spacing if needed.',
        cueLabel: 'Click + next to Auto layout (Shift+A)',
        verifyHint: 'Detects Padding, Gap, or Resizing controls appearing in the Design panel.',
        shortcutMac: '⇧A',
        shortcutWin: 'Shift+A',
      },
      {
        title: 'Add & Set Export Scale',
        instruction:
          'Scroll to the bottom of the right Design sidebar, click plus (+) beside Export, set the scale to 2x (or 1x / 3x), and pick PNG or SVG.',
        cueLabel: 'Add Export (2x PNG / SVG)',
        verifyHint: 'Checks that scale, format (PNG/SVG), and Preview rows render below Export.',
      },
      {
        title: 'Export Clean Asset',
        instruction:
          'Inspect the export preview to ensure shadows and padding are not clipped, then click Export at the bottom-right to save your file.',
        cueLabel: 'Click Export to save 2x asset',
        verifyHint: 'Detects the Save dialog or confirms the export action has settled.',
        shortcutMac: '⇧⌘E',
        shortcutWin: 'Shift+Ctrl+E',
      },
    ],
  },

  'github-desktop-resolve-merge-conflict': {
    title: 'GitHub Desktop Merge Conflicts',
    summary:
      'Fetch origin, inspect conflicted files, resolve Git conflict markers in your external editor, and confirm clean commit readiness.',
    appLabel: 'GitHub Desktop',
    whenToUse:
      'Helpful when pulling or merging a branch triggers merge conflicts and you want a calm, step-by-step checklist before committing.',
    triggerExample: 'Help me resolve this merge conflict safely in GitHub Desktop.',
    compatibility: 'GitHub Desktop 3.x on macOS, Windows, or Linux (read-only guide mode).',
    prerequisites: [
      'Open the affected repository in GitHub Desktop with your external code editor configured.',
      'Review every diff carefully before finalizing a merge commit.',
    ],
    steps: [
      {
        title: 'Fetch Origin',
        instruction:
          'Click Fetch origin in the top toolbar so GitHub Desktop refreshes remote branch state and highlights any conflicts.',
        cueLabel: 'Click Fetch origin',
        verifyHint: 'Watches for Pull origin, Last fetched, or conflict indicators in the toolbar.',
        shortcutMac: '⇧⌘T',
        shortcutWin: 'Ctrl+Shift+T',
      },
      {
        title: 'Inspect Conflicted Files',
        instruction:
          'Review the conflict modal or the left Changes sidebar for every file marked with a yellow warning icon.',
        cueLabel: 'Review every conflicted file',
        verifyHint: 'Waits while you step through the list of conflicted files.',
      },
      {
        title: 'Open in Editor & Resolve',
        instruction:
          'Click Open in your external editor next to a conflicted file. Keep the intended code, delete all Git conflict markers, and save the file.',
        cueLabel: 'Open in editor, remove markers & save',
        verifyHint: 'Checks for Resolved or No conflicts remaining status once files are saved.',
        shortcutMac: '⇧⌘A',
        shortcutWin: 'Ctrl+Shift+A',
      },
      {
        title: 'Verify Clean Commit Readiness',
        instruction:
          'Return to GitHub Desktop, confirm zero conflicted files remain, inspect the final diff, and check that Continue merge or Commit is enabled.',
        cueLabel: 'Confirm Continue merge / Commit is ready',
        verifyHint: 'Detects the enabled Continue merge or Commit button at the bottom-left.',
      },
    ],
  },

  'obs-studio-mic-noise-suppression': {
    title: 'OBS Studio Mic Noise Suppression',
    summary:
      'Add a Noise Suppression filter (RNNoise or Speex) to your microphone track in the Audio Mixer to cut fan, keyboard, and room hum.',
    appLabel: 'OBS Studio',
    whenToUse:
      'Ideal before streaming, recording tutorials, or joining a call when background PC fans, AC hum, or mechanical keys creep into your mic.',
    triggerExample: 'Help me add RNNoise noise suppression to my mic in OBS Studio.',
    compatibility: 'OBS Studio 29+ on macOS, Windows, or Linux (read-only guide mode).',
    prerequisites: [
      'Make sure your active microphone source (usually Mic/Aux) is visible and unmuted in the Audio Mixer dock.',
      'Speak at a normal volume so you can compare noise reduction against voice clarity.',
    ],
    steps: [
      {
        title: 'Open Mic Audio Menu',
        instruction:
          'In the Audio Mixer dock at the bottom, click the three-dot menu icon next to your Mic/Aux track.',
        cueLabel: 'Open Mic/Aux menu in Audio Mixer',
        verifyHint: 'Detects the context menu containing the Filters option.',
      },
      {
        title: 'Select Filters',
        instruction: 'Click Filters in the dropdown menu to open the Audio Filters window for your microphone.',
        cueLabel: 'Click Filters',
        verifyHint: 'Detects the Audio Filters window opening on screen.',
      },
      {
        title: 'Add Noise Suppression Filter',
        instruction:
          'Click the plus (+) Add button at the bottom-left of the Filters dialog, choose Noise Suppression, and confirm the filter name.',
        cueLabel: 'Click + → Noise Suppression',
        verifyHint: 'Checks that Method, RNNoise, or Speex controls appear on the right pane.',
      },
      {
        title: 'Choose Method & Close',
        instruction:
          'In the Method dropdown, select RNNoise (stronger isolation, slightly higher CPU) or Speex (lightweight with a suppression level slider), then click Close.',
        cueLabel: 'Select RNNoise (or Speex) & Close',
        verifyHint: 'Detects the dropdown change and confirms the dialog settles cleanly.',
      },
    ],
  },

  'photoshop-export-transparent-png': {
    title: 'Photoshop Transparent PNG Export',
    summary:
      'Export the active Adobe Photoshop document through Export As with PNG format, alpha transparency checked, and your chosen scale factor.',
    appLabel: 'Adobe Photoshop',
    whenToUse:
      'Use when exporting logos, stickers, UI icons, or cutouts that must keep a clean transparent background without white edges.',
    triggerExample: 'Help me export this Photoshop canvas as a 2x transparent PNG.',
    compatibility: 'Adobe Photoshop 2024+ (v25–v27) on macOS or Windows.',
    prerequisites: [
      'Ensure the canvas background is transparent (hide or unlock the solid white Background layer if present).',
    ],
    steps: [
      {
        title: 'Open File Menu',
        instruction: 'Click File in the top-left menu bar to access Photoshop’s export commands.',
        cueLabel: 'Open File menu',
        verifyHint: 'Checks for the Export submenu item inside the File dropdown.',
      },
      {
        title: 'Choose Export As...',
        instruction: 'Hover over Export in the menu and click Export As... (or press the shortcut) to open the export dialog.',
        cueLabel: 'Click Export → Export As...',
        verifyHint: 'Detects the Export As dialog window opening and finishing layout.',
        shortcutMac: '⌥⇧⌘W',
        shortcutWin: 'Alt+Shift+Ctrl+W',
      },
      {
        title: 'Verify PNG & Transparency',
        instruction:
          'Under File Settings on the right, set Format to PNG, check Transparency, and pick your scale factor (default 1x, or 2x / 3x).',
        cueLabel: 'Set PNG + Transparency (1x / 2x / 3x)',
        verifyHint: 'Monitors updates inside the File Settings panel or waits for confirmation.',
      },
      {
        title: 'Export & Save File',
        instruction:
          'Click the blue Export button at the bottom-right, then pick your destination folder and filename in the OS save dialog.',
        cueLabel: 'Click Export & pick save path',
        verifyHint: 'Detects the system Save dialog opening.',
      },
    ],
  },

  'proxmox-ve-vm-snapshot': {
    title: 'Proxmox VE VM Snapshot',
    summary:
      'Create a safe pre-change virtual machine snapshot in the Proxmox VE Web UI and verify TASK OK in the task log before modifying anything.',
    appLabel: 'Proxmox VE',
    whenToUse:
      'Use before OS upgrades, kernel updates, or config experiments so you can roll back a QEMU virtual machine cleanly if needed.',
    triggerExample: 'Walk me through taking a safe VM snapshot in Proxmox VE.',
    compatibility: 'Proxmox VE 8/9 Web UI in any modern desktop browser on macOS, Windows, or Linux.',
    prerequisites: [
      'Log in to the Proxmox VE Web UI and verify you are looking at the exact VM ID and storage pool.',
      'This checklist stays strictly guide-only (L0) so you approve every infrastructure action yourself.',
    ],
    steps: [
      {
        title: 'Select Target VM',
        instruction: 'In the left Server View resource tree, click the virtual machine you want to snapshot.',
        cueLabel: 'Select target VM in Server View',
        verifyHint: 'Checks that VM navigation items like Summary and Snapshots appear.',
      },
      {
        title: 'Open Snapshots Tab',
        instruction: 'In the middle VM submenu column, click Snapshots to view existing snapshots and actions.',
        cueLabel: 'Click Snapshots',
        verifyHint: 'Detects the Take Snapshot button in the main Snapshots toolbar.',
      },
      {
        title: 'Click Take Snapshot',
        instruction:
          'Click Take Snapshot, enter a clear name (default: pre-change-backup), choose whether to include RAM state, and click Take Snapshot to confirm.',
        cueLabel: 'Take Snapshot (pre-change-backup)',
        verifyHint: 'Checks for the snapshot modal (Include RAM option) and waits for confirmation.',
      },
      {
        title: 'Verify TASK OK',
        instruction:
          'Watch the bottom Tasks pane (or Task Viewer) until it prints TASK OK, and verify the new snapshot shows up in the snapshot tree.',
        cueLabel: 'Confirm TASK OK in task log',
        verifyHint: 'Detects TASK OK status and confirms the snapshot tree settles cleanly.',
      },
    ],
  },

  'system-files-batch-rename': {
    title: 'Finder & Explorer Batch Rename',
    summary:
      'Select a group of files, optionally isolate them in a new subfolder, and rename them in one clean pass without breaking extensions.',
    appLabel: 'Finder / File Explorer',
    whenToUse:
      'Great for cleaning up camera exports, design deliverables, or screenshots with consistent names and numbered indexes.',
    triggerExample: 'Show me how to batch-rename these files safely without losing extensions.',
    compatibility: 'macOS Finder or Windows 10/11 File Explorer (read-only guide mode).',
    prerequisites: [
      'Open the folder containing the files you want to rename and double-check that unrelated system files are excluded.',
    ],
    steps: [
      {
        title: 'Select Multiple Files',
        instruction:
          'Select only the target files using Cmd+Click / Ctrl+Click for individual items or Shift+Click for a contiguous range.',
        cueLabel: 'Select only the files to rename',
        verifyHint: 'Detects selection count changes inside the file list viewport.',
        shortcutMac: '⌘-Click / ⇧-Click',
        shortcutWin: 'Ctrl+Click / Shift+Click',
      },
      {
        title: 'Optional: Group into Subfolder',
        instruction:
          'To keep the batch tidy, right-click the selection and choose New Folder with Selection (macOS), or create a New Folder (Windows) and move the files inside.',
        cueLabel: 'Group into a subfolder (optional)',
        verifyHint: 'Watches for folder updates or continues once you confirm.',
      },
      {
        title: 'Open Batch Rename',
        instruction:
          'In macOS Finder, right-click the selection and choose Rename... In Windows File Explorer, press F2 with all target files selected to apply a numbered name.',
        cueLabel: 'Rename... (Finder) or F2 (Explorer)',
        verifyHint: 'Detects the Finder Rename dialog or Explorer inline filename editor.',
        shortcutWin: 'F2',
      },
      {
        title: 'Preview & Confirm Names',
        instruction:
          'Check the example preview so extensions (.png, .pdf, .mp4) stay intact, then click Rename or press Enter. Press Cmd+Z / Ctrl+Z right away if you need to undo.',
        cueLabel: 'Verify preview & apply rename',
        verifyHint: 'Waits for the updated filenames to settle inside the folder view.',
      },
    ],
  },

  'vscode-go-delve-debug': {
    title: 'VS Code Go Delve Debugging',
    summary:
      'Place a breakpoint in a Go file, open Run and Debug, launch a Delve session, and step through live Variables and the Call Stack.',
    appLabel: 'Visual Studio Code',
    whenToUse:
      'Use when tracing a tricky Go bug, inspecting goroutine stacks, or verifying branch behavior interactively instead of adding temporary print statements.',
    triggerExample: 'Help me set a breakpoint and debug this Go file with Delve in VS Code.',
    compatibility: 'Visual Studio Code with the official Go extension (Delve) on macOS, Windows, or Linux.',
    prerequisites: [
      'Open your Go workspace in VS Code with the Go extension and Delve (`dlv`) installed.',
    ],
    steps: [
      {
        title: 'Set Breakpoint in Gutter',
        instruction:
          'Click the left margin (line gutter) beside a Go statement in your open .go file to place a red breakpoint dot (or press F9).',
        cueLabel: 'Click line gutter for red breakpoint',
        verifyHint: 'Detects the red breakpoint dot appearing in the editor gutter.',
        shortcutMac: 'F9',
        shortcutWin: 'F9',
      },
      {
        title: 'Open Run and Debug',
        instruction: 'Click the Run and Debug (play-bug) icon in the far-left VS Code Activity Bar.',
        cueLabel: 'Open Run and Debug sidebar',
        verifyHint: 'Checks that Start Debugging controls load inside the left sidebar.',
        shortcutMac: '⇧⌘D',
        shortcutWin: 'Ctrl+Shift+D',
      },
      {
        title: 'Start Delve Session',
        instruction:
          'Click the green Start Debugging button (or press F5) to attach Delve and watch the bottom status bar turn orange.',
        cueLabel: 'Click Start Debugging (F5)',
        verifyHint: 'Detects the orange debug bar plus Variables and Call Stack views.',
        shortcutMac: 'F5',
        shortcutWin: 'F5',
      },
      {
        title: 'Inspect Variables & Call Stack',
        instruction:
          'Use the floating Debug toolbar (Step Over, Step Into, Continue) while inspecting local values, goroutines, and the Call Stack on the left.',
        cueLabel: 'Inspect Variables & Call Stack',
        verifyHint: 'Monitors the sidebar panels until execution pauses and settles.',
      },
    ],
  },

  'wordpress-permalink-ssl-check': {
    title: 'WordPress Permalink & SSL Check',
    summary:
      'Verify and flush SEO-friendly Post name permalinks to fix 404 routes, then check HTTPS/SSL status inside Site Health without touching server keys.',
    appLabel: 'WordPress Admin',
    whenToUse:
      'Use after migrating a site, updating rewrite rules, or seeing unexpected 404 post URLs and browser mixed-content warnings.',
    triggerExample: 'Help me flush WordPress permalinks and verify HTTPS in Site Health.',
    compatibility: 'WordPress 6.x Admin dashboard in any desktop browser on macOS, Windows, or Linux.',
    prerequisites: [
      'Sign in to WordPress Admin with an administrator account capable of viewing Settings and Tools > Site Health.',
    ],
    steps: [
      {
        title: 'Open Settings Menu',
        instruction: 'In the dark left WordPress Admin sidebar, hover over or click Settings.',
        cueLabel: 'Open Settings in sidebar',
        verifyHint: 'Detects the Permalinks submenu link appearing under Settings.',
      },
      {
        title: 'Open Permalinks',
        instruction: 'Click Permalinks under Settings to open URL structure options.',
        cueLabel: 'Click Permalinks',
        verifyHint: 'Checks that the Permalink Settings page loads.',
      },
      {
        title: 'Confirm Post Name & Save',
        instruction:
          'Confirm Post name (/%postname%/) is selected, then click Save Changes at the bottom to flush WordPress rewrite rules.',
        cueLabel: 'Check Post name & click Save Changes',
        verifyHint: 'Detects the “Permalink structure updated” banner at the top of the page.',
      },
      {
        title: 'Check HTTPS in Site Health',
        instruction:
          'Open Tools > Site Health and verify your site is running on HTTPS with zero SSL or mixed-content warnings.',
        cueLabel: 'Tools → Site Health (check HTTPS)',
        verifyHint: 'Checks that the Site Health view opens for final inspection.',
      },
    ],
  },
};

const ZH_SKILLS: LocalizedSkillCatalogMap = {
  'blender-bevel-modifier-render': {
    title: 'Blender 倒角修改器与渲染预览',
    summary: '为选中网格添加倒角（Bevel）修改器，调节分段数获得顺滑高光倒角，并一键启动相机预览渲染。',
    appLabel: 'Blender',
    whenToUse: '当 3D 模型硬边在着色或测试渲染中显得过于锋利，希望无损添加柔和高光倒角时使用。',
    triggerExample: '帮我在 Blender 里给选中模型加一个 3 段倒角修改器，然后渲染预览。',
    compatibility: 'macOS、Windows、Linux 上的 Blender 3.6 / 4.x（针对密集图标边栏自动启用 2 倍局部放大）。',
    prerequisites: [
      '已在 Blender 中打开场景，且目标网格对象位于 3D 视图中。',
      '如需检查最终出图效果，请先确认场景中已配置相机和基础灯光。',
    ],
    steps: [
      {
        title: '打开修改器选项卡',
        instruction: '在 3D 视图中选中目标网格，然后点击右侧竖排属性图标栏中的蓝色扳手「修改器」图标。',
        cueLabel: '点击蓝色扳手（Modifiers）图标',
        verifyHint: '检测属性面板中是否出现「添加修改器」按钮或界面区域变化。',
      },
      {
        title: '添加倒角修改器',
        instruction: '依次点击「添加修改器 → 生成 → 倒角（Add Modifier > Generate > Bevel）」，为模型挂载无损倒角。',
        cueLabel: '添加修改器 → 生成 → 倒角',
        verifyHint: '确认右侧修改器列表中已新增 Bevel 卡片。',
      },
      {
        title: '调整倒角分段数',
        instruction: '在 Bevel 卡片中将 Segments（分段）设为 3（轻量模型可选 2，更圆润高光可选 4），并在 3D 视图观察倒角高光变化。',
        cueLabel: '设置 Segments = 3（可选 2–4）',
        verifyHint: '检测 3D 视图中的模型边缘像素变化，或由你手动确认完成。',
      },
      {
        title: '启动渲染预览',
        instruction: '点击顶部菜单「渲染 → 渲染图像（Render > Render Image）」，或直接按 F12，等待渲染窗口绘制完成。',
        cueLabel: '渲染 → 渲染图像（F12）',
        verifyHint: '检测 Blender Render / Render Result 窗口出现并等待画面稳定。',
        shortcutMac: 'F12',
        shortcutWin: 'F12',
      },
    ],
  },

  'cloudflare-dashboard-dns-ssl-check': {
    title: 'Cloudflare DNS 代理与 SSL 检查',
    summary: '核查 A / CNAME 记录的代理云朵状态，并确认 SSL/TLS 加密模式已设为 Full (Strict) 完全（严格）。',
    appLabel: 'Cloudflare 控制台',
    whenToUse: '适合网站上线前或切换 DNS 后，快速确认流量是否按预期经由 Cloudflare 代理且源站证书受到严格校验。',
    triggerExample: '帮我检查 Cloudflare 的 DNS 代理状态，确认 SSL/TLS 是完全（严格）模式。',
    compatibility: 'macOS、Windows、Linux 下 Chrome、Safari、Edge、Firefox、Brave、Arc 中的 Cloudflare 控制台。',
    prerequisites: [
      '已登录 Cloudflare 控制台并进入目标域名（Zone）页面。',
      '截图或分享界面时请注意遮挡 Account ID、API Token 与源站真实 IP。',
    ],
    steps: [
      {
        title: '打开 DNS 记录页面',
        instruction: '在左侧域名导航栏展开 DNS 并点击 Records（记录），查看域名的 A、AAAA 与 CNAME 解析项。',
        cueLabel: '打开 DNS → Records',
        verifyHint: '检测页面是否加载代理状态（Proxied / DNS only / CNAME）列。',
      },
      {
        title: '核对 A / CNAME 代理状态',
        instruction: '逐条检查网站 A 或 CNAME 记录：橙色云朵（Proxied）会经过 Cloudflare 代理，灰色云朵（DNS only）则直连源站。',
        cueLabel: '确认 A/CNAME 为橙色云朵已代理',
        verifyHint: '等待你在 DNS 记录表格中核对完每一行状态并保持画面稳定。',
      },
      {
        title: '进入 SSL/TLS 概览',
        instruction: '在左侧菜单点击 SSL/TLS 并打开 Overview（概览），查看 Cloudflare 与源站之间的加密模式。',
        cueLabel: '打开 SSL/TLS → Overview',
        verifyHint: '检测加密模式选择器及概览页面完成加载。',
      },
      {
        title: '确认完全（严格）模式',
        instruction: '确认加密模式为 Full (Strict)（完全（严格）），确保端到端校验证书有效性；支持 HTTPS 的源站切勿使用 Flexible。',
        cueLabel: '确认模式为 Full (Strict)',
        verifyHint: '核对 Full (Strict) 状态标签并等待页面稳定。',
      },
    ],
  },

  'davinci-resolve-subtitle-export': {
    title: 'DaVinci Resolve 字幕视频导出',
    summary: '切换至交付（Deliver）页面，选择 H.264 Master MP4 预设，开启音频与字幕导出并加入渲染队列。',
    appLabel: 'DaVinci Resolve',
    whenToUse: '适合完成剪辑后，将带有内嵌烧录字幕或外挂 SRT/WebVTT 字幕轨的成片稳妥添加到渲染队列。',
    triggerExample: '带我把 DaVinci Resolve 时间线导出成带字幕的 MP4 视频。',
    compatibility: 'macOS、Windows、Linux 上的 DaVinci Resolve 18 / 19+（只读引导模式）。',
    prerequisites: [
      '时间线中已包含处于启用且未静音状态的 Subtitle 字幕轨道。',
      '请确认目标输出磁盘拥有充足的可用空间。',
    ],
    steps: [
      {
        title: '打开交付（Deliver）页面',
        instruction: '点击底部导航栏右侧的火箭图标（Deliver），进入导出与渲染工作区。',
        cueLabel: '切换至 Deliver 交付页面',
        verifyHint: '检测左侧是否出现 Render Settings 与 Add to Render Queue 控件。',
        shortcutMac: '⇧8',
        shortcutWin: 'Shift+8',
      },
      {
        title: '选择 H.264 Master MP4 预设',
        instruction: '在左上角 Render Settings 面板中点击 H.264 Master 预设，并确认 Format 格式为 MP4。',
        cueLabel: '选择 H.264 Master（MP4）',
        verifyHint: '检测 Format / H.264 / MP4 标签与面板状态更新。',
      },
      {
        title: '确认音频与字幕设置',
        instruction: '确保已勾选 Export Audio，随后向下滚动至 Subtitle Settings，开启 Export Subtitle，并选择烧录到视频（Burn into video）或导出独立字幕文件。',
        cueLabel: '开启音频与字幕导出选项',
        verifyHint: '检测 Render Settings 区域的勾选变化或由你手动确认。',
      },
      {
        title: '添加到渲染队列',
        instruction: '核对顶部的文件名与输出路径（Location），然后点击左下角 Add to Render Queue 将任务加入右侧队列。',
        cueLabel: '点击 Add to Render Queue',
        verifyHint: '检测右侧渲染队列中是否新增了待渲染任务项。',
      },
    ],
  },

  'docker-desktop-container-logs': {
    title: 'Docker Desktop 容器日志排查',
    summary: '定位已退出或健康检查异常的容器，从最新一行向上排查 stdout/stderr 日志，并核对端口映射与退出码。',
    appLabel: 'Docker Desktop',
    whenToUse: '当本地容器启动即退出、健康检查报 Unhealthy，或预期端口无法访问时快速定位原因。',
    triggerExample: '帮我在 Docker Desktop 里看看哪个容器异常退出了，并查一下日志和端口映射。',
    compatibility: 'macOS、Windows、Linux 上的 Docker Desktop 4.x（只读引导模式）。',
    prerequisites: [
      '已启动 Docker Desktop 且本地引擎正常运行。',
      '请避免粘贴或公开包含 API Key、Token 或密码的环境变量及原始日志行。',
    ],
    steps: [
      {
        title: '打开容器列表',
        instruction: '点击 Docker Desktop 左侧导航栏中的 Containers，查看所有运行中、已退出与异常容器。',
        cueLabel: '打开 Containers 容器列表',
        verifyHint: '检测列表中的 Status、Port、Running 或 Exited 等状态标签。',
      },
      {
        title: '选中异常或退出容器',
        instruction: '找到标记为 Exited 或 Unhealthy 的容器，先留意其 Port(s) 列，再点击容器名称进入详情页。',
        cueLabel: '点击 Exited 或 Unhealthy 容器',
        verifyHint: '确认容器详情页的 Logs、Inspect、Exec、Files 标签已出现。',
      },
      {
        title: '查看最新运行日志',
        instruction: '点击 Logs 选项卡并滚动到底部最新行，重点检查启动报错、缺失环境变量或端口冲突信息。',
        cueLabel: '在 Logs 中检查 stdout/stderr 报错',
        verifyHint: '等待你在日志视图中查看错误输出并保持画面稳定。',
      },
      {
        title: '核对端口映射与状态',
        instruction: '切换至 Inspect 选项卡，确认宿主机到容器的端口映射、数据卷挂载及退出码；切勿泄露敏感环境变量值。',
        cueLabel: '在 Inspect 中确认端口映射',
        verifyHint: '检测 Inspect 面板中的 Ports、Mounts 或 Network 信息。',
      },
    ],
  },

  'excel-pivot-table-summary': {
    title: 'Excel 数据透视表汇总',
    summary: '基于带表头的数据区域在新工作表创建数据透视表，并快速拖入行标签与数值字段完成分类汇总。',
    appLabel: 'Microsoft Excel',
    whenToUse: '想对报表数据做快速求和、计数或分组对比，又不想手写复杂 SUMIFS 公式或改动原始数据时使用。',
    triggerExample: '教我用 Excel 把这张表格做成数据透视表来按分类汇总。',
    compatibility: 'macOS 或 Windows 上的 Microsoft Excel 365 / 2021+（只读引导模式）。',
    prerequisites: [
      '已在 Excel 中打开包含清晰首行列标题的数据表，且表头无多余合并单元格。',
    ],
    steps: [
      {
        title: '点击数据表内任意单元格',
        instruction: '在带有列标题的表格区域内点击任意非空单元格，便于 Excel 自动识别整张数据范围。',
        cueLabel: '选中数据区域内任意单元格',
        verifyHint: '检测工作表数据区域内的选中状态变化。',
      },
      {
        title: '切换至「插入」选项卡',
        instruction: '点击顶部功能区（Ribbon）中的「插入（Insert）」选项卡。',
        cueLabel: '打开 Insert 插入选项卡',
        verifyHint: '检测工具栏左侧是否显示「数据透视表（PivotTable）」按钮。',
        shortcutWin: 'Alt+N',
      },
      {
        title: '创建数据透视表',
        instruction: '点击工具栏最左侧的「数据透视表（PivotTable）」，确认选择「新工作表（New Worksheet）」以避免覆盖原数据，然后点击确定。',
        cueLabel: '点击 PivotTable 并确认创建',
        verifyHint: '检测创建透视表对话框或右侧字段列表面板出现。',
        shortcutWin: 'Alt+N, V',
      },
      {
        title: '配置行与值字段',
        instruction: '在右侧「数据透视表字段」面板中，将分组类别字段拖入「行（Rows）」，将数值指标字段拖入「值（Values）」。',
        cueLabel: '将类别拖到行、指标拖到值',
        verifyHint: '检测新工作表左侧区域生成汇总透视结果。',
      },
    ],
  },

  'figma-auto-layout-export': {
    title: 'Figma 自动布局与高清导出',
    summary: '为选中画框一键添加 Auto Layout 自动布局，配置 1x/2x/3x 的 PNG 或 SVG 导出并检查边缘无裁切。',
    appLabel: 'Figma',
    whenToUse: '适合把松散图层整理为自适应容器，并快速导出用于研发交付或宣传配图的高清切图。',
    triggerExample: '带我给这个 Figma 画框加上自动布局，然后导出成 2x 高清 PNG。',
    compatibility: 'macOS、Windows、Linux 上的 Figma 桌面端或现代浏览器。',
    prerequisites: [
      '已打开拥有编辑或导出权限的 Figma 文件及目标画框。',
    ],
    steps: [
      {
        title: '选中目标画框或图层',
        instruction: '在画布或左侧 Layers 图层面板中，点击需要转为自动布局的目标画框或编组。',
        cueLabel: '选中画框或目标图层',
        verifyHint: '检测右侧 Design 面板是否出现 Auto layout 相关选项。',
      },
      {
        title: '应用自动布局',
        instruction: '在右侧 Design 栏点击 Auto layout 旁边的加号（+），或直接按快捷键 Shift+A 添加自动布局并按需调整间距。',
        cueLabel: '点击 Auto layout 旁边的 +（Shift+A）',
        verifyHint: '检测面板中是否出现 Padding、Gap 或 Resizing 等布局属性。',
        shortcutMac: '⇧A',
        shortcutWin: 'Shift+A',
      },
      {
        title: '添加并设置导出倍率',
        instruction: '滚动到右侧面板底部的 Export 区域，点击加号（+），将倍率设为 2x（或 1x / 3x），并选择 PNG 或 SVG 格式。',
        cueLabel: '添加 Export（2x PNG / SVG）',
        verifyHint: '检测导出设置区是否显示倍率、格式与 Preview 预览项。',
      },
      {
        title: '检查预览并导出切图',
        instruction: '查看导出预览确认阴影与内边距没有被裁切，随后点击右下角 Export 按钮保存高清文件。',
        cueLabel: '点击 Export 保存 2x 文件',
        verifyHint: '检测系统保存对话框弹出或导出状态稳定完成。',
        shortcutMac: '⇧⌘E',
        shortcutWin: 'Shift+Ctrl+E',
      },
    ],
  },

  'github-desktop-resolve-merge-conflict': {
    title: 'GitHub Desktop 解决合并冲突',
    summary: '拉取远端更新、排查冲突文件列表、在外部编辑器中清理冲突标记并确认可安全提交合并。',
    appLabel: 'GitHub Desktop',
    whenToUse: '当拉取或合并分支出现 Git 冲突，希望一步步核对差异后再完成提交时使用。',
    triggerExample: '帮我在 GitHub Desktop 里安全地解决这个合并冲突。',
    compatibility: 'macOS、Windows、Linux 上的 GitHub Desktop 3.x（只读引导模式）。',
    prerequisites: [
      '已在 GitHub Desktop 打开存在冲突的仓库，并已配置好外部代码编辑器。',
      '提交合并前请仔细审阅每一处代码变更。',
    ],
    steps: [
      {
        title: '拉取远端最新状态（Fetch origin）',
        instruction: '点击顶部工具栏的 Fetch origin，让 GitHub Desktop 刷新远端分支并标出所有冲突状态。',
        cueLabel: '点击 Fetch origin',
        verifyHint: '检测工具栏按钮更新为 Pull origin、Last fetched 或提示存在冲突。',
        shortcutMac: '⇧⌘T',
        shortcutWin: 'Ctrl+Shift+T',
      },
      {
        title: '查看冲突文件清单',
        instruction: '在冲突提示弹窗或左侧 Changes 列表中，逐个检查带有黄色警告图标的冲突文件。',
        cueLabel: '检查所有带警告图标的冲突文件',
        verifyHint: '等待你在左侧列表或弹窗中完成冲突文件核对。',
      },
      {
        title: '用外部编辑器打开并解决冲突',
        instruction: '点击冲突文件旁的 Open in 外部编辑器按钮；保留正确代码，删掉全部 Git 冲突标记行并保存文件。',
        cueLabel: '打开编辑器、清除冲突标记并保存',
        verifyHint: '保存后检测 Resolved 或 No conflicts remaining 等解决状态。',
        shortcutMac: '⇧⌘A',
        shortcutWin: 'Ctrl+Shift+A',
      },
      {
        title: '确认可继续合并或提交',
        instruction: '切回 GitHub Desktop，确认冲突数归零并审阅最终 Diff，核实左下角 Continue merge 或 Commit 按钮已变为可点击状态。',
        cueLabel: '确认 Continue merge / Commit 已就绪',
        verifyHint: '检测左下角提交按钮恢复可用并等待画面稳定。',
      },
    ],
  },

  'obs-studio-mic-noise-suppression': {
    title: 'OBS Studio 麦克风智能降噪',
    summary: '为混音器中的麦克风轨道添加噪声抑制滤镜（RNNoise 或 Speex），有效削弱风扇、键盘与环境底噪。',
    appLabel: 'OBS Studio',
    whenToUse: '开播、录教程或线上会议前，希望降低机箱风扇、空调声或机械键盘敲击声对人声的干扰时使用。',
    triggerExample: '帮我在 OBS Studio 里给麦克风加上 RNNoise 降噪滤镜。',
    compatibility: 'macOS、Windows、Linux 上的 OBS Studio 29+（只读引导模式）。',
    prerequisites: [
      '请确认当前麦克风音轨（通常为 Mic/Aux）已在混音器中显示且未静音。',
      '配置时正常说话并观察电平条，以便平衡降噪强度与人声清晰度。',
    ],
    steps: [
      {
        title: '打开麦克风更多菜单',
        instruction: '在底部的「混音器（Audio Mixer）」面板中，点击 Mic/Aux 音轨旁的三个点菜单图标。',
        cueLabel: '打开混音器中 Mic/Aux 菜单',
        verifyHint: '检测右键/下拉菜单中是否出现「滤镜（Filters）」选项。',
      },
      {
        title: '进入滤镜设置',
        instruction: '在下拉菜单中点击「滤镜（Filters）」，打开该麦克风的音频滤镜窗口。',
        cueLabel: '点击 Filters（滤镜）',
        verifyHint: '检测音频滤镜配置窗口已打开并完成加载。',
      },
      {
        title: '添加噪声抑制滤镜',
        instruction: '点击滤镜窗口左下角的加号（+），选择「噪声抑制（Noise Suppression）」并确认滤镜名称。',
        cueLabel: '点击 + → 选择噪声抑制',
        verifyHint: '检测右侧参数栏中出现 Method、RNNoise 或 Speex 选项。',
      },
      {
        title: '选择降噪算法并关闭',
        instruction: '在右侧「方法（Method）」下拉框选择 RNNoise（降噪效果更好，占用略高）或 Speex（更省 CPU 且带抑制等级滑块），然后点击关闭。',
        cueLabel: '选择 RNNoise（或 Speex）并关闭',
        verifyHint: '检测下拉选项变更并确认配置界面稳定。',
      },
    ],
  },

  'photoshop-export-transparent-png': {
    title: 'Photoshop 导出透明背景 PNG',
    summary: '通过「导出为」对话框将当前文档导出为带 Alpha 透明通道的 PNG，并核对格式、透明选项与缩放倍率。',
    appLabel: 'Adobe Photoshop',
    whenToUse: '导出 Logo、贴纸、UI 图标或抠图素材时，确保背景保持纯净透明而不被自动填充白底。',
    triggerExample: '帮我把这个 Photoshop 稿件导出成 2x 透明背景 PNG。',
    compatibility: 'macOS 或 Windows 上的 Adobe Photoshop 2024+（v25–v27）。',
    prerequisites: [
      '确保画布已具备透明背景（若存在白色锁定「背景」图层，请先隐藏或解锁该图层）。',
    ],
    steps: [
      {
        title: '打开文件菜单',
        instruction: '点击左上角菜单栏中的「文件（File）」，展开导出相关命令。',
        cueLabel: '打开文件（File）菜单',
        verifyHint: '检测下拉菜单中是否出现「导出（Export）」子菜单。',
      },
      {
        title: '选择「导出为...」',
        instruction: '将鼠标移至「导出（Export）」并点击「导出为...（Export As...）」，或直接按快捷键唤起导出对话框。',
        cueLabel: '点击 导出 → 导出为...',
        verifyHint: '检测 Export As / 导出为 窗口弹出并完成渲染。',
        shortcutMac: '⌥⇧⌘W',
        shortcutWin: 'Alt+Shift+Ctrl+W',
      },
      {
        title: '确认 PNG 格式与透明度',
        instruction: '在右侧「文件设置」中将格式设为 PNG，勾选「透明度（Transparency）」，并选择导出倍率（默认 1x，可选 2x / 3x）。',
        cueLabel: '设置 PNG + 透明度（1x / 2x / 3x）',
        verifyHint: '检测右侧文件设置面板的变化或等待你手动确认。',
      },
      {
        title: '导出并保存文件',
        instruction: '点击右下角蓝色的「导出（Export）」按钮，随后在系统保存对话框中选择输出文件夹与文件名。',
        cueLabel: '点击导出并选择保存路径',
        verifyHint: '检测系统「存储 / 保存」对话框弹出。',
      },
    ],
  },

  'proxmox-ve-vm-snapshot': {
    title: 'Proxmox VE 虚拟机快照',
    summary: '在 Proxmox VE 网页管理界面为变更前的虚拟机创建安全快照，并在任务日志确认 TASK OK。',
    appLabel: 'Proxmox VE',
    whenToUse: '在进行系统升级、内核更新或配置调整前为 QEMU 虚拟机留存回滚点，降低操作风险。',
    triggerExample: '带我在 Proxmox VE 里给这台虚拟机打一个变更前快照。',
    compatibility: 'macOS、Windows、Linux 现代浏览器中的 Proxmox VE 8 / 9 Web UI。',
    prerequisites: [
      '已登录 Proxmox VE Web 控制台，并提前核对目标 VM ID 与存储池。',
      '运维变更全程保持只读引导（L0），由你本人确认执行每一步。',
    ],
    steps: [
      {
        title: '选中目标虚拟机',
        instruction: '在左侧 Server View（服务器视图）资源树中，点击需要创建快照的目标 QEMU 虚拟机。',
        cueLabel: '在左侧资源树选择目标 VM',
        verifyHint: '检测中间栏是否显示 Summary（摘要）与 Snapshots（快照）菜单。',
      },
      {
        title: '打开快照（Snapshots）面板',
        instruction: '在中间的虚拟机导航列表中，点击 Snapshots（快照）查看现有快照树与操作栏。',
        cueLabel: '点击 Snapshots',
        verifyHint: '检测主面板左上角出现 Take Snapshot 按钮。',
      },
      {
        title: '点击创建快照并命名',
        instruction: '点击 Take Snapshot，输入易于辨认的名称（默认：pre-change-backup），按需选择是否包含内存（Include RAM），确认创建。',
        cueLabel: 'Take Snapshot（pre-change-backup）',
        verifyHint: '检测快照弹窗及 Include RAM 选项出现或等待手动确认。',
      },
      {
        title: '确认任务日志显示 TASK OK',
        instruction: '留意底部 Tasks（任务）状态栏或弹窗，直到出现 TASK OK，并确认新快照已列出在快照树中。',
        cueLabel: '在底部日志确认 TASK OK',
        verifyHint: '检测 TASK OK 字样并确认快照树界面稳定。',
      },
    ],
  },

  'system-files-batch-rename': {
    title: '访达与资源管理器批量重命名',
    summary: '安全多选目标文件，可选先归拢至独立子文件夹，在不丢失扩展名的前提下一次完成批量重命名。',
    appLabel: 'Finder / 文件资源管理器',
    whenToUse: '适合整理相机照片、设计导出图或屏幕截图，快速统一文件名前缀与序号。',
    triggerExample: '教我如何批量重命名这组文件，并且不要把扩展名弄丢。',
    compatibility: 'macOS 访达（Finder）或 Windows 10/11 文件资源管理器（只读引导模式）。',
    prerequisites: [
      '已打开目标文件所在目录，并注意避开不需要修改的系统文件。',
    ],
    steps: [
      {
        title: '多选需要重命名的文件',
        instruction: '使用 Cmd+单击（macOS）或 Ctrl+单击（Windows）点选多个文件，或用 Shift+单击连续框选。',
        cueLabel: '仅选中需要重命名的目标文件',
        verifyHint: '检测文件列表中已选项目数量状态变化。',
        shortcutMac: '⌘-单击 / ⇧-单击',
        shortcutWin: 'Ctrl+单击 / Shift+单击',
      },
      {
        title: '可选：归类到独立子文件夹',
        instruction: '为保持目录整洁，可右键选中的文件选择「用所选项目新建文件夹」（macOS），或在 Windows 下新建文件夹并先移入其中。',
        cueLabel: '先归入子文件夹（可选）',
        verifyHint: '等待文件夹视图更新完成或由你手动确认跳过。',
      },
      {
        title: '打开批量重命名',
        instruction: 'macOS 访达中右键所选文件并点击「重命名...」；Windows 文件资源管理器选中全部目标后直接按 F2 即可按序号批量命名。',
        cueLabel: '重命名...（Finder）或 F2（Explorer）',
        verifyHint: '检测访达重命名弹窗或资源管理器内联文件名编辑框出现。',
        shortcutWin: 'F2',
      },
      {
        title: '预览并确认新文件名',
        instruction: '仔细预览示例名称，确认 .png、.pdf、.mp4 等原始扩展名保持不变后点击应用或按回车；若需撤回可立即按 Cmd+Z / Ctrl+Z。',
        cueLabel: '核对预览结果并应用重命名',
        verifyHint: '等待目录下新的文件名列表更新并稳定。',
      },
    ],
  },

  'vscode-go-delve-debug': {
    title: 'VS Code Go Delve 断点调试',
    summary: '在 Go 源码行号槽添加断点，打开运行与调试面板启动 Delve 会话，并实时查看变量与调用栈。',
    appLabel: 'Visual Studio Code',
    whenToUse: '排查棘手的 Go 逻辑问题、观察 goroutine 调用栈或变量状态变化时，比反复打日志更高效。',
    triggerExample: '带我在 VS Code 里用 Delve 给这段 Go 代码打断点并调试。',
    compatibility: 'macOS、Windows、Linux 上已安装 Go 扩展（Delve）的 Visual Studio Code。',
    prerequisites: [
      '已在 VS Code 打开 Go 项目，并安装了官方 Go 扩展与 Delve（dlv）。',
    ],
    steps: [
      {
        title: '在行号槽设置断点',
        instruction: '点击目标 .go 文件代码行左侧的空白行号槽（gutter）放置红色断点圆点，也可直接按 F9。',
        cueLabel: '点击行号槽添加红色断点',
        verifyHint: '检测编辑器左侧行号槽出现红色断点标记。',
        shortcutMac: 'F9',
        shortcutWin: 'F9',
      },
      {
        title: '打开「运行和调试」面板',
        instruction: '点击 VS Code 最左侧活动栏中的「运行和调试（播放+小虫子）」图标。',
        cueLabel: '打开运行和调试侧边栏',
        verifyHint: '检测左侧边栏加载 Start Debugging 调试入口。',
        shortcutMac: '⇧⌘D',
        shortcutWin: 'Ctrl+Shift+D',
      },
      {
        title: '启动 Delve 调试会话',
        instruction: '点击绿色「开始调试」三角按钮（或按 F5）拉起 Delve，观察底部状态栏变为橙色即表示进入调试态。',
        cueLabel: '点击开始调试（F5）',
        verifyHint: '检测底部橙色状态栏及 Variables / Call Stack 面板出现。',
        shortcutMac: 'F5',
        shortcutWin: 'F5',
      },
      {
        title: '查看变量与调用栈',
        instruction: '使用顶部悬浮调试工具条（单步跳过 / 单步进入 / 继续），并在左侧观察实时变量、goroutine 与 Call Stack 调用栈。',
        cueLabel: '查看 Variables 与 Call Stack',
        verifyHint: '等待程序命中状态及左侧调试信息稳定刷新。',
      },
    ],
  },

  'wordpress-permalink-ssl-check': {
    title: 'WordPress 固定链接与 HTTPS 检查',
    summary: '刷新并确认 SEO 友好的「文章名」固定链接结构以修复 404，随后在站点健康中检查 HTTPS 与 SSL 状态。',
    appLabel: 'WordPress 后台',
    whenToUse: '网站迁移、更换伪静态规则或遇到文章页面 404、浏览器混合内容告警时快速核验。',
    triggerExample: '帮我刷新 WordPress 固定链接并检查站点健康的 HTTPS 状态。',
    compatibility: 'macOS、Windows、Linux 任意桌面浏览器中的 WordPress 6.x 后台。',
    prerequisites: [
      '已使用管理员账号登录 WordPress 后台，拥有访问「设置」和「工具 → 站点健康」的权限。',
    ],
    steps: [
      {
        title: '打开设置菜单',
        instruction: '在 WordPress 后台左侧深色导航栏中，悬停或点击「设置（Settings）」。',
        cueLabel: '在左侧栏打开 Settings 设置',
        verifyHint: '检测菜单展开后是否出现「固定链接（Permalinks）」子项。',
      },
      {
        title: '进入固定链接页面',
        instruction: '点击「设置」下的「固定链接（Permalinks）」，打开 URL 结构选项。',
        cueLabel: '点击 Permalinks 固定链接',
        verifyHint: '检测固定链接设置（Permalink Settings）页面完成加载。',
      },
      {
        title: '确认「文章名」并保存',
        instruction: '确认选中「文章名（/%postname%/）」，点击页面底部「保存更改（Save Changes）」以刷新伪静态重写规则。',
        cueLabel: '确认文章名并点击保存更改',
        verifyHint: '检测页面顶部出现「固定链接结构已更新」提示条。',
      },
      {
        title: '在站点健康中核查 HTTPS',
        instruction: '打开「工具 → 站点健康（Tools > Site Health）」，确认站点已启用 HTTPS 且无 SSL 或混合内容警告。',
        cueLabel: '工具 → 站点健康（检查 HTTPS）',
        verifyHint: '检测站点健康（Site Health）页面成功打开供最终检查。',
      },
    ],
  },
};

const ZH_TW_SKILLS: LocalizedSkillCatalogMap = {
  'blender-bevel-modifier-render': {
    title: 'Blender 倒角修改器與算繪預覽',
    summary: '為選取的網格加上倒角（Bevel）修改器，調整細分段數以呈現滑順高光，並啟動相機預覽算繪。',
    appLabel: 'Blender',
    whenToUse: '當 3D 模型的銳利邊緣在預覽或測試算繪中顯得過於生硬，希望以非破壞性方式製作柔和高光倒角時使用。',
    triggerExample: '幫我在 Blender 裡替選取的模型加上 3 段倒角修改器並算繪預覽。',
    compatibility: 'macOS、Windows、Linux 上的 Blender 3.6 / 4.x（針對密集圖示側欄自動啟用 2 倍局部放大）。',
    prerequisites: [
      '已在 Blender 開啟場景，且目標網格物件位於 3D 檢視區中。',
      '若要檢視最終成像，請先確認場景已有相機與基礎燈光。',
    ],
    steps: [
      {
        title: '開啟修改器分頁',
        instruction: '在 3D 檢視區選取目標網格，接著點擊右側直排屬性圖示列中的藍色扳手「修改器」圖示。',
        cueLabel: '點擊藍色扳手（Modifiers）圖示',
        verifyHint: '偵測屬性面板中是否出現 Add Modifier 按鈕或畫面更新。',
      },
      {
        title: '新增倒角修改器',
        instruction: '依序點擊 Add Modifier > Generate > Bevel，為網格掛載非破壞性倒角效果。',
        cueLabel: 'Add Modifier → Generate → Bevel',
        verifyHint: '確認右側修改器清單已新增 Bevel 卡片。',
      },
      {
        title: '調整倒角分段數',
        instruction: '在 Bevel 卡片中將 Segments 設為 3（輕量網格可選 2，更圓滑高光可選 4），並在 3D 檢視區觀察柔化後的邊緣高光。',
        cueLabel: '設定 Segments = 3（可選 2–4）',
        verifyHint: '偵測 3D 檢視區邊緣像素變化，或由你手動確認完成。',
      },
      {
        title: '啟動算繪預覽',
        instruction: '點擊頂部選單 Render > Render Image（或直接按 F12），等待 Blender Render 視窗繪製完成。',
        cueLabel: 'Render → Render Image（F12）',
        verifyHint: '偵測算繪結果視窗出現並等待畫面穩定。',
        shortcutMac: 'F12',
        shortcutWin: 'F12',
      },
    ],
  },

  'cloudflare-dashboard-dns-ssl-check': {
    title: 'Cloudflare DNS 代理與 SSL 檢查',
    summary: '檢查 A / CNAME 紀錄的代理雲朵狀態，並確認 SSL/TLS 加密模式設為 Full (Strict) 完整（嚴格）。',
    appLabel: 'Cloudflare 控制台',
    whenToUse: '適合網站上線前或調整 DNS 後，快速核對流量是否經由 Cloudflare 代理且來源伺服器憑證受到嚴格驗證。',
    triggerExample: '幫我檢查 Cloudflare 的 DNS 代理狀態，並確認 SSL/TLS 是完整（嚴格）模式。',
    compatibility: 'macOS、Windows、Linux 上 Chrome、Safari、Edge、Firefox、Brave、Arc 的 Cloudflare 控制台。',
    prerequisites: [
      '已登入 Cloudflare 控制台並進入目標網域（Zone）。',
      '截圖或分享畫面時請留意遮蔽 Account ID、API Token 與來源伺服器 IP。',
    ],
    steps: [
      {
        title: '開啟 DNS 紀錄頁面',
        instruction: '在左側網域側欄展開 DNS 並點擊 Records，檢視網域的 A、AAAA 與 CNAME 紀錄。',
        cueLabel: '開啟 DNS → Records',
        verifyHint: '偵測頁面是否載入 Proxy status（Proxied / DNS only / CNAME）欄位。',
      },
      {
        title: '核對 A / CNAME 代理狀態',
        instruction: '檢查網站 A 或 CNAME 紀錄：橘色雲朵（Proxied）代表經過 Cloudflare 代理，灰色雲朵（DNS only）代表僅做 DNS 解析。',
        cueLabel: '確認 A/CNAME 為橘色雲朵已代理',
        verifyHint: '等待你在 DNS 紀錄表格中檢視完每一筆並保持畫面穩定。',
      },
      {
        title: '開啟 SSL/TLS 總覽',
        instruction: '點擊左側選單 SSL/TLS 並進入 Overview，檢視 Cloudflare 與來源伺服器之間的連線加密方式。',
        cueLabel: '開啟 SSL/TLS → Overview',
        verifyHint: '偵測加密模式選項與總覽頁面載入完成。',
      },
      {
        title: '確認完整（嚴格）模式',
        instruction: '確認加密模式為 Full (Strict)（完整（嚴格）），確保端到端憑證驗證；支援 HTTPS 的來源伺服器請勿選用 Flexible。',
        cueLabel: '確認模式為 Full (Strict)',
        verifyHint: '核對 Full (Strict) 標籤並等待面板穩定。',
      },
    ],
  },

  'davinci-resolve-subtitle-export': {
    title: 'DaVinci Resolve 字幕影片輸出',
    summary: '切換到交付（Deliver）頁面，選擇 H.264 Master MP4 預設，啟用音訊與字幕輸出並加入算繪佇列。',
    appLabel: 'DaVinci Resolve',
    whenToUse: '完成剪輯後，適合用來輸出含有內嵌燒錄字幕或獨立 SRT/WebVTT 字幕檔的成品影片。',
    triggerExample: '帶我把 DaVinci Resolve 的時間軸輸出成含字幕的 MP4 影片。',
    compatibility: 'macOS、Windows、Linux 上的 DaVinci Resolve 18 / 19+（唯讀引導模式）。',
    prerequisites: [
      '時間軸中須包含已啟用且未靜音的 Subtitle 字幕軌。',
      '請確認輸出資料夾所在的磁碟空間充足。',
    ],
    steps: [
      {
        title: '開啟交付（Deliver）頁面',
        instruction: '點擊底部導覽列右側的火箭圖示（Deliver），進入影片輸出工作區。',
        cueLabel: '切換至 Deliver 交付頁面',
        verifyHint: '偵測左側面板出現 Render Settings 與 Add to Render Queue 按鈕。',
        shortcutMac: '⇧8',
        shortcutWin: 'Shift+8',
      },
      {
        title: '選擇 H.264 Master MP4 預設',
        instruction: '在左上角 Render Settings 面板選取 H.264 Master 預設，並確認 Format 設為 MP4。',
        cueLabel: '選取 H.264 Master（MP4）',
        verifyHint: '偵測 MP4 / H.264 / Format 標籤與面板狀態更新。',
      },
      {
        title: '確認音訊與字幕設定',
        instruction: '確認已勾選 Export Audio，再向下捲動至 Subtitle Settings，開啟 Export Subtitle 並選擇燒錄進影片或另存為獨立檔案。',
        cueLabel: '啟用音訊與字幕輸出',
        verifyHint: '偵測 Render Settings 勾選變化或由你手動確認。',
      },
      {
        title: '加入算繪佇列',
        instruction: '核對頂端的檔名與儲存位置（Location），接著點擊左下角 Add to Render Queue 將工作加入佇列。',
        cueLabel: '點擊 Add to Render Queue',
        verifyHint: '偵測右側算繪佇列中是否出現新增的工作項目。',
      },
    ],
  },

  'docker-desktop-container-logs': {
    title: 'Docker Desktop 容器日誌排查',
    summary: '找出已停止或健康檢查異常的容器，從最新一行檢視 stdout/stderr 日誌，並確認連接埠對應與結束代碼。',
    appLabel: 'Docker Desktop',
    whenToUse: '當本機容器一啟動就結束、健康狀態顯示 Unhealthy，或無法連上預期連接埠時快速查明原因。',
    triggerExample: '幫我在 Docker Desktop 查看哪個容器異常停止，並檢查日誌與連接埠設定。',
    compatibility: 'macOS、Windows、Linux 上的 Docker Desktop 4.x（唯讀引導模式）。',
    prerequisites: [
      '已開啟 Docker Desktop 且本機引擎正常運作。',
      '請避免複製或公開包含 API 金鑰、Token 或密碼的環境變數與原始日誌。',
    ],
    steps: [
      {
        title: '開啟容器清單',
        instruction: '點擊 Docker Desktop 左側導覽列的 Containers，檢視所有執行中、已結束與異常的容器。',
        cueLabel: '開啟 Containers 容器清單',
        verifyHint: '偵測表格中的 Status、Port、Running 或 Exited 等狀態標籤。',
      },
      {
        title: '選取異常或已停止的容器',
        instruction: '找到標示為 Exited 或 Unhealthy 的容器，先留意其 Port(s) 欄位，再點擊名稱進入詳細檢視。',
        cueLabel: '點擊 Exited 或 Unhealthy 容器',
        verifyHint: '確認詳細頁面出現 Logs、Inspect、Exec、Files 分頁。',
      },
      {
        title: '檢視最新日誌',
        instruction: '點擊 Logs 分頁並捲動至底部最新行，找出啟動錯誤、缺少環境變數或連接埠衝突訊息。',
        cueLabel: '在 Logs 檢查 stdout/stderr 錯誤',
        verifyHint: '等待你在 Logs 區域檢視錯誤訊息並保持畫面穩定。',
      },
      {
        title: '確認連接埠對應',
        instruction: '切換至 Inspect 分頁，核對主機與容器的連接埠對應、掛載磁碟區與結束代碼；切勿外洩私密環境變數值。',
        cueLabel: '在 Inspect 確認連接埠對應',
        verifyHint: '偵測 Inspect 面板中的 Ports、Mounts 或 Network 資訊。',
      },
    ],
  },

  'excel-pivot-table-summary': {
    title: 'Excel 樞紐分析表彙整',
    summary: '從具有欄標題的資料表在新工作表建立樞紐分析表，快速拖放列與值欄位完成分類統計。',
    appLabel: 'Microsoft Excel',
    whenToUse: '想快速統計總計、計數或分類分布，同時不想撰寫複雜公式或更動原始資料時使用。',
    triggerExample: '教我在 Excel 把這份資料表做成樞紐分析表來做分類彙整。',
    compatibility: 'macOS 或 Windows 上的 Microsoft Excel 365 / 2021+（唯讀引導模式）。',
    prerequisites: [
      '已在 Excel 開啟首列包含欄標題的表格，且標題列沒有合併儲存格。',
    ],
    steps: [
      {
        title: '點選資料表內任一儲存格',
        instruction: '在含有欄標題的資料範圍內點擊任一非空白儲存格，讓 Excel 自動辨識整張表格。',
        cueLabel: '選取資料表內任一儲存格',
        verifyHint: '偵測作用中工作表內的選取狀態變化。',
      },
      {
        title: '切換至「插入」索引標籤',
        instruction: '點擊頂部功能區（Ribbon）中的「插入（Insert）」索引標籤。',
        cueLabel: '開啟 Insert 插入索引標籤',
        verifyHint: '偵測工具列左側是否顯示「樞紐分析表（PivotTable）」按鈕。',
        shortcutWin: 'Alt+N',
      },
      {
        title: '建立樞紐分析表',
        instruction: '點擊最左側的「樞紐分析表（PivotTable）」，確認選擇「新工作表（New Worksheet）」避免覆蓋原資料，然後按下確定。',
        cueLabel: '點擊 PivotTable 並確認建立',
        verifyHint: '偵測建立樞紐分析表對話方塊或右側欄位面板出現。',
        shortcutWin: 'Alt+N, V',
      },
      {
        title: '設定列與值欄位',
        instruction: '在右側「樞紐分析表欄位」面板中，將分類欄位拖入「列（Rows）」，並將數值指標欄位拖入「值（Values）」。',
        cueLabel: '將分類拖到列、指標拖到值',
        verifyHint: '偵測新工作表左側出現彙整後的報表。',
      },
    ],
  },

  'figma-auto-layout-export': {
    title: 'Figma 自動排版與高清輸出',
    summary: '為選取的畫框套用 Auto Layout 自動排版，設定 1x/2x/3x 的 PNG 或 SVG 輸出，確認邊緣未被裁切後儲存檔案。',
    appLabel: 'Figma',
    whenToUse: '適合將鬆散圖層整理成彈性容器，並輸出清晰的介面元件或行銷圖檔。',
    triggerExample: '帶我幫這個 Figma 畫框套用自動排版，再輸出成 2x 高清 PNG。',
    compatibility: 'macOS、Windows、Linux 上的 Figma 桌面版或現代瀏覽器。',
    prerequisites: [
      '已開啟具備編輯或輸出權限的 Figma 檔案與目標畫框。',
    ],
    steps: [
      {
        title: '選取目標畫框或圖層',
        instruction: '在畫布或左側 Layers 面板中，點擊想轉為自動排版的畫框或圖層群組。',
        cueLabel: '選取目標畫框或圖層',
        verifyHint: '偵測右側 Design 面板是否顯示 Auto layout 選項。',
      },
      {
        title: '套用自動排版',
        instruction: '在右側 Design 側欄點擊 Auto layout 旁的加號（+），或直接按 Shift+A 套用並依需求微調間距與內距。',
        cueLabel: '點擊 Auto layout 旁的 +（Shift+A）',
        verifyHint: '偵測面板出現 Padding、Gap 或 Resizing 等控制項。',
        shortcutMac: '⇧A',
        shortcutWin: 'Shift+A',
      },
      {
        title: '新增並設定輸出倍率',
        instruction: '捲動到右側面板底部的 Export 區塊，點擊加號（+），將倍率設為 2x（或 1x / 3x），並選擇 PNG 或 SVG 格式。',
        cueLabel: '新增 Export（2x PNG / SVG）',
        verifyHint: '偵測輸出設定區顯示倍率、格式與 Preview 預覽。',
      },
      {
        title: '確認預覽並輸出',
        instruction: '檢查預覽畫面確認陰影與內距沒有被裁切，再點擊右下角 Export 按鈕儲存檔案。',
        cueLabel: '點擊 Export 儲存 2x 檔案',
        verifyHint: '偵測系統儲存對話方塊出現或輸出動作完成。',
        shortcutMac: '⇧⌘E',
        shortcutWin: 'Shift+Ctrl+E',
      },
    ],
  },

  'github-desktop-resolve-merge-conflict': {
    title: 'GitHub Desktop 解決合併衝突',
    summary: '擷取遠端更新、檢視衝突檔案、透過外部編輯器移除衝突標記，並確認可安全完成合併提交。',
    appLabel: 'GitHub Desktop',
    whenToUse: '當拉取或合併分支遇到 Git 衝突，希望有條理地檢視每處差異後再提交時使用。',
    triggerExample: '幫我在 GitHub Desktop 裡安全地解決這次合併衝突。',
    compatibility: 'macOS、Windows、Linux 上的 GitHub Desktop 3.x（唯讀引導模式）。',
    prerequisites: [
      '已在 GitHub Desktop 開啟發生衝突的儲存庫，並已設定好外部程式碼編輯器。',
      '完成合併提交前請仔細檢視所有變更內容。',
    ],
    steps: [
      {
        title: '擷取遠端更新（Fetch origin）',
        instruction: '點擊頂部工具列的 Fetch origin，讓 GitHub Desktop 更新遠端分支狀態並標示衝突。',
        cueLabel: '點擊 Fetch origin',
        verifyHint: '偵測工具列更新為 Pull origin、Last fetched 或衝突提示。',
        shortcutMac: '⇧⌘T',
        shortcutWin: 'Ctrl+Shift+T',
      },
      {
        title: '檢視衝突檔案清單',
        instruction: '檢查衝突對話方塊或左側 Changes 清單中，所有帶有黃色警告圖示的衝突檔案。',
        cueLabel: '檢查所有標示警告的衝突檔案',
        verifyHint: '等待你逐一確認清單中的衝突檔案。',
      },
      {
        title: '開啟外部編輯器並解決衝突',
        instruction: '點擊衝突檔案旁的 Open in 外部編輯器按鈕；保留正確的程式碼，移除所有 Git 衝突標記行後儲存檔案。',
        cueLabel: '開啟編輯器、清除標記並儲存',
        verifyHint: '偵測檔案儲存後出現 Resolved 或 No conflicts remaining 狀態。',
        shortcutMac: '⇧⌘A',
        shortcutWin: 'Ctrl+Shift+A',
      },
      {
        title: '確認可提交合併',
        instruction: '返回 GitHub Desktop，確認已無任何衝突檔案、檢視最終差異，並確認左下角 Continue merge 或 Commit 按鈕已啟用。',
        cueLabel: '確認 Continue merge / Commit 已啟用',
        verifyHint: '偵測左下角提交按鈕已恢復可點擊狀態。',
      },
    ],
  },

  'obs-studio-mic-noise-suppression': {
    title: 'OBS Studio 麥克風智能降噪',
    summary: '在混音器為麥克風軌加入雜訊抑制濾鏡（RNNoise 或 Speex），有效降低風扇、鍵盤與環境底噪。',
    appLabel: 'OBS Studio',
    whenToUse: '直播、錄製教學或視訊會議前，想減少主機風扇聲、冷氣低頻與機械鍵盤敲擊聲時使用。',
    triggerExample: '幫我在 OBS Studio 裡替麥克風加上 RNNoise 降噪濾鏡。',
    compatibility: 'macOS、Windows、Linux 上的 OBS Studio 29+（唯讀引導模式）。',
    prerequisites: [
      '確認麥克風音軌（通常為 Mic/Aux）已顯示在混音器面板且未靜音。',
      '調整時正常說話並觀察音量表，以便兼顧降噪效果與人聲清晰度。',
    ],
    steps: [
      {
        title: '開啟麥克風更多選單',
        instruction: '在底部的混音器（Audio Mixer）面板中，點擊 Mic/Aux 音軌旁的三點選單圖示。',
        cueLabel: '開啟混音器的 Mic/Aux 選單',
        verifyHint: '偵測下拉選單是否出現「濾鏡（Filters）」選項。',
      },
      {
        title: '開啟濾鏡設定',
        instruction: '在選單中點擊「濾鏡（Filters）」，開啟麥克風的音訊濾鏡視窗。',
        cueLabel: '點擊 Filters（濾鏡）',
        verifyHint: '偵測音訊濾鏡設定視窗開啟並完成顯示。',
      },
      {
        title: '新增雜訊抑制濾鏡',
        instruction: '點擊視窗左下角的加號（+），選擇「雜訊抑制（Noise Suppression）」並確認濾鏡名稱。',
        cueLabel: '點擊 + → 選擇雜訊抑制',
        verifyHint: '偵測右側設定區出現 Method、RNNoise 或 Speex 欄位。',
      },
      {
        title: '選擇演算法並關閉',
        instruction: '在右側 Method 下拉選單選取 RNNoise（降噪品質較佳、CPU 負擔略高）或 Speex（較省資源且含抑制等級滑桿），最後點擊關閉。',
        cueLabel: '選擇 RNNoise（或 Speex）並關閉',
        verifyHint: '偵測選項變更並確認對話方塊穩定。',
      },
    ],
  },

  'photoshop-export-transparent-png': {
    title: 'Photoshop 輸出透明背景 PNG',
    summary: '透過「轉存為」對話方塊將目前文件輸出為具 Alpha 透明背景的 PNG，並核對格式、透明度與縮放比例。',
    appLabel: 'Adobe Photoshop',
    whenToUse: '輸出標誌、貼圖、介面圖示或去背素材時，確保背景維持乾淨透明而不會補成白底。',
    triggerExample: '幫我把這份 Photoshop 檔案輸出成 2x 透明背景 PNG。',
    compatibility: 'macOS 或 Windows 上的 Adobe Photoshop 2024+（v25–v27）。',
    prerequisites: [
      '確認畫布本身具備透明背景（若仍有白色鎖定的「背景」圖層，請先隱藏或解鎖）。',
    ],
    steps: [
      {
        title: '開啟檔案選單',
        instruction: '點擊左上角選單列中的「檔案（File）」，檢視轉存相關指令。',
        cueLabel: '開啟檔案（File）選單',
        verifyHint: '偵測選單內出現「轉存（Export）」子選單。',
      },
      {
        title: '選擇「轉存為...」',
        instruction: '將游標停留在「轉存（Export）」上並點擊「轉存為...（Export As...）」，或直接按下快速鍵開啟對話方塊。',
        cueLabel: '點擊 轉存 → 轉存為...',
        verifyHint: '偵測 Export As / 轉存為 視窗出現並完成版面繪製。',
        shortcutMac: '⌥⇧⌘W',
        shortcutWin: 'Alt+Shift+Ctrl+W',
      },
      {
        title: '確認 PNG 格式與透明度',
        instruction: '在右側「檔案設定」將格式設為 PNG，勾選「透明度（Transparency）」，並選擇倍率（預設 1x，可選 2x / 3x）。',
        cueLabel: '設定 PNG + 透明度（1x / 2x / 3x）',
        verifyHint: '偵測右側檔案設定面板變化或等待手動確認。',
      },
      {
        title: '輸出並儲存檔案',
        instruction: '點擊右下角藍色的「轉存（Export）」按鈕，接著在系統儲存對話方塊選擇資料夾與檔名。',
        cueLabel: '點擊轉存並選擇儲存路徑',
        verifyHint: '偵測系統儲存對話方塊開啟。',
      },
    ],
  },

  'proxmox-ve-vm-snapshot': {
    title: 'Proxmox VE 虛擬機快照',
    summary: '在 Proxmox VE 網頁介面為變更前的虛擬機建立安全快照，並在工作紀錄確認 TASK OK。',
    appLabel: 'Proxmox VE',
    whenToUse: '進行系統更新、核心升級或設定測試前替 QEMU 虛擬機建立還原點，降低維運風險。',
    triggerExample: '帶我在 Proxmox VE 裡替這台虛擬機建立變更前快照。',
    compatibility: 'macOS、Windows、Linux 現代瀏覽器中的 Proxmox VE 8 / 9 Web UI。',
    prerequisites: [
      '已登入 Proxmox VE Web 控制台，並確認選對目標 VM ID 與儲存池。',
      '維運變更全程維持唯讀引導（L0），由你本人確認並執行每一步。',
    ],
    steps: [
      {
        title: '選取目標虛擬機',
        instruction: '在左側 Server View（伺服器檢視）資源樹中，點擊需要建立快照的 QEMU 虛擬機。',
        cueLabel: '在左側資源樹選取目標 VM',
        verifyHint: '偵測中間欄位顯示 Summary 與 Snapshots 項目。',
      },
      {
        title: '開啟快照（Snapshots）面板',
        instruction: '在中間的虛擬機選單欄點擊 Snapshots，檢視現有快照樹與操作按鈕。',
        cueLabel: '點擊 Snapshots',
        verifyHint: '偵測主畫面左上角出現 Take Snapshot 按鈕。',
      },
      {
        title: '點擊建立快照並命名',
        instruction: '點擊 Take Snapshot，輸入清楚的名稱（預設：pre-change-backup），決定是否包含記憶體（Include RAM），然後確認建立。',
        cueLabel: 'Take Snapshot（pre-change-backup）',
        verifyHint: '偵測快照對話方塊與 Include RAM 選項出現或等待手動確認。',
      },
      {
        title: '確認工作紀錄顯示 TASK OK',
        instruction: '留意底部 Tasks（工作）窗格或視窗，直到出現 TASK OK，並確認新快照已顯示於快照樹。',
        cueLabel: '於底部紀錄確認 TASK OK',
        verifyHint: '偵測 TASK OK 狀態並確認快照樹介面穩定。',
      },
    ],
  },

  'system-files-batch-rename': {
    title: 'Finder 與檔案總管批次重新命名',
    summary: '安全多選目標檔案，可視需要集中到子資料夾，並在不遺失副檔名的情況下一次完成批次重新命名。',
    appLabel: 'Finder / 檔案總管',
    whenToUse: '整理相片、設計輸出檔或螢幕截圖時，用來快速套用統一前綴與編號格式。',
    triggerExample: '教我怎麼批次重新命名這些檔案，而且不會弄丟副檔名。',
    compatibility: 'macOS Finder 或 Windows 10/11 檔案總管（唯讀引導模式）。',
    prerequisites: [
      '已開啟包含目標檔案的資料夾，並留意排除無關的系統檔案。',
    ],
    steps: [
      {
        title: '多選目標檔案',
        instruction: '使用 Cmd+點擊（macOS）或 Ctrl+點擊（Windows）挑選個別檔案，或以 Shift+點擊選取連續範圍。',
        cueLabel: '僅選取要重新命名的檔案',
        verifyHint: '偵測檔案清單中的已選取項目數量變化。',
        shortcutMac: '⌘-點擊 / ⇧-點擊',
        shortcutWin: 'Ctrl+點擊 / Shift+點擊',
      },
      {
        title: '選用：集中至新子資料夾',
        instruction: '若想保持目錄整齊，可在右鍵選單選擇「使用所選項目新增資料夾」（macOS），或在 Windows 建立新資料夾後先將檔案移入。',
        cueLabel: '集中至子資料夾（選用）',
        verifyHint: '等待資料夾畫面更新完成或由你手動確認繼續。',
      },
      {
        title: '開啟批次重新命名',
        instruction: 'macOS Finder 請在右鍵選單點擊「重新命名...」；Windows 檔案總管選取整批檔案後直接按 F2 即可套用編號命名。',
        cueLabel: '重新命名...（Finder）或 F2（檔案總管）',
        verifyHint: '偵測 Finder 重新命名視窗或檔案總管行內編輯欄出現。',
        shortcutWin: 'F2',
      },
      {
        title: '預覽並確認新檔名',
        instruction: '確認範例預覽中的原始副檔名（.png、.pdf、.mp4）完整保留，再點擊套用或按 Enter；若需復原可立即按 Cmd+Z / Ctrl+Z。',
        cueLabel: '確認預覽並套用重新命名',
        verifyHint: '等待資料夾中的新檔名清單穩定呈現。',
      },
    ],
  },

  'vscode-go-delve-debug': {
    title: 'VS Code Go Delve 中斷點除錯',
    summary: '在 Go 程式碼行號邊欄加上中斷點，開啟執行與除錯檢視啟動 Delve 工作階段，並即時檢視變數與呼叫堆疊。',
    appLabel: 'Visual Studio Code',
    whenToUse: '追蹤複雜的 Go 程式錯誤、檢視 goroutine 呼叫堆疊或驗證分支邏輯時，比暫時印出日誌更直覺。',
    triggerExample: '帶我在 VS Code 裡用 Delve 替這份 Go 程式設中斷點並除錯。',
    compatibility: 'macOS、Windows、Linux 上已安裝 Go 擴充功能（Delve）的 Visual Studio Code。',
    prerequisites: [
      '已在 VS Code 開啟 Go 專案，並安裝官方 Go 擴充功能與 Delve（dlv）。',
    ],
    steps: [
      {
        title: '在邊欄設定中斷點',
        instruction: '點擊開啟中的 .go 檔案左側行號邊欄（gutter）放置紅色中斷點圓點，或直接按 F9。',
        cueLabel: '點擊行號邊欄新增紅色中斷點',
        verifyHint: '偵測編輯器左側邊欄出現紅色中斷點標記。',
        shortcutMac: 'F9',
        shortcutWin: 'F9',
      },
      {
        title: '開啟「執行與除錯」檢視',
        instruction: '點擊 VS Code 最左側活動列中的「執行與除錯（播放與臭蟲）」圖示。',
        cueLabel: '開啟執行與除錯側欄',
        verifyHint: '偵測左側面板已載入 Start Debugging 控制項。',
        shortcutMac: '⇧⌘D',
        shortcutWin: 'Ctrl+Shift+D',
      },
      {
        title: '啟動 Delve 除錯工作階段',
        instruction: '點擊綠色 Start Debugging 按鈕（或按 F5）啟動 Delve，底部狀態列轉為橘色即代表進入除錯模式。',
        cueLabel: '點擊開始除錯（F5）',
        verifyHint: '偵測底部橘色狀態列以及 Variables、Call Stack 面板出現。',
        shortcutMac: 'F5',
        shortcutWin: 'F5',
      },
      {
        title: '檢視變數與呼叫堆疊',
        instruction: '搭配上方浮動除錯工具列（逐步執行 / 逐步進入 / 繼續），在左側即時檢視變數、goroutine 與 Call Stack。',
        cueLabel: '檢視 Variables 與 Call Stack',
        verifyHint: '等待程式暫停狀態與左側除錯面板穩定更新。',
      },
    ],
  },

  'wordpress-permalink-ssl-check': {
    title: 'WordPress 永久連結與 HTTPS 檢查',
    summary: '重新儲存「文章名稱」永久連結以修復 404 頁面，並在網站狀態中核查 HTTPS 與 SSL 憑證健康度。',
    appLabel: 'WordPress 後台',
    whenToUse: '網站搬遷、更新網址規則，或出現文章頁面 404 與混合內容警告時使用。',
    triggerExample: '幫我重新整理 WordPress 永久連結並檢查 HTTPS 網站狀態。',
    compatibility: 'macOS、Windows、Linux 任意桌面瀏覽器中的 WordPress 6.x 後台。',
    prerequisites: [
      '已使用管理員帳號登入 WordPress 後台，可檢視「設定」與「工具 → 網站狀態」。',
    ],
    steps: [
      {
        title: '開啟設定選單',
        instruction: '在左側深色 WordPress 管理員側欄中，移動游標至或點擊「設定（Settings）」。',
        cueLabel: '於左側欄開啟 Settings 設定',
        verifyHint: '偵測展開選單內出現「永久連結（Permalinks）」子項。',
      },
      {
        title: '開啟永久連結頁面',
        instruction: '點擊「設定」底下的「永久連結（Permalinks）」，檢視網址結構選項。',
        cueLabel: '點擊 Permalinks 永久連結',
        verifyHint: '偵測 Permalink Settings 頁面完成載入。',
      },
      {
        title: '確認「文章名稱」並儲存',
        instruction: '確認已選擇「文章名稱（/%postname%/）」，並點擊頁面底部的「儲存變更（Save Changes）」以重新產生網址規則。',
        cueLabel: '確認文章名稱並點擊儲存變更',
        verifyHint: '偵測頁面頂端顯示「永久連結結構已更新」通知列。',
      },
      {
        title: '於網站狀態檢查 HTTPS',
        instruction: '開啟「工具 → 網站狀態（Tools > Site Health）」，確認網站使用 HTTPS 且無 SSL 或混合內容警示。',
        cueLabel: '工具 → 網站狀態（檢查 HTTPS）',
        verifyHint: '偵測 Site Health 頁面成功載入以供最後確認。',
      },
    ],
  },
};

const JA_SKILLS: LocalizedSkillCatalogMap = {
  'blender-bevel-modifier-render': {
    title: 'Blender ベベルモディファイアーとレンダリング',
    summary: '選択したメッシュに Bevel モディファイアーを追加し、滑らかなハイライトになるようセグメント数を調整してプレビューレンダリングを実行します。',
    appLabel: 'Blender',
    whenToUse: '3D モデルのエッジが鋭すぎる場合、非破壊のベベルで自然な光沢の角を作りたいときに最適です。',
    triggerExample: 'Blender で選択メッシュにセグメント 3 のベベルを付けてレンダリングしたい。',
    compatibility: 'macOS / Windows / Linux 版 Blender 3.6・4.x（密度の高いアイコンバーには 2x ズームクロップを使用）。',
    prerequisites: [
      'Blender でシーンを開き、対象のメッシュを 3D ビューポートで確認できる状態にします。',
      'レンダリング結果を確認する場合は、カメラと基本ライトを配置しておいてください。',
    ],
    steps: [
      {
        title: 'モディファイアー タブを開く',
        instruction: '3D ビューポートで対象メッシュを選択し、右側プロパティの縦アイコンバーから青いスパナ（Modifiers）をクリックします。',
        cueLabel: '青いスパナ（Modifiers）アイコンをクリック',
        verifyHint: 'プロパティパネルに Add Modifier ボタンが表示されたことを検出します。',
      },
      {
        title: 'Bevel モディファイアーを追加',
        instruction: 'Add Modifier > Generate > Bevel をクリックし、非破壊ベベルを追加します。',
        cueLabel: 'Add Modifier → Generate → Bevel',
        verifyHint: '右側のパネルに Bevel カードが追加されたことを確認します。',
      },
      {
        title: 'ベベルのセグメントを調整',
        instruction: 'Bevel カード内の Segments を 3 に設定し（軽量なら 2、より滑らかには 4）、3D ビューポートで角のハイライトを確認します。',
        cueLabel: 'Segments = 3 に設定（2〜4）',
        verifyHint: '3D ビューポートのエッジ変化を検出するか、手動確認を待ちます。',
      },
      {
        title: '画像をレンダリング',
        instruction: '上部メニューの Render > Render Image をクリックするか F12 キーを押し、レンダリングウィンドウの描画完了を待ちます。',
        cueLabel: 'Render → Render Image（F12）',
        verifyHint: 'Blender Render / Render Result ウィンドウの表示と描画の安定を確認します。',
        shortcutMac: 'F12',
        shortcutWin: 'F12',
      },
    ],
  },

  'cloudflare-dashboard-dns-ssl-check': {
    title: 'Cloudflare DNS プロキシ・SSL 点検',
    summary: 'A / CNAME レコードのプロキシ状態を確認し、SSL/TLS 暗号化モードが Full (Strict) になっているかをチェックします。',
    appLabel: 'Cloudflare ダッシュボード',
    whenToUse: '公開前や DNS 変更後に、通信が意図通り Cloudflare を経由しオリジン証明書が厳密に検証されているか確認したいときに使えます。',
    triggerExample: 'Cloudflare の DNS プロキシ状態と SSL/TLS が Full (Strict) か確認したい。',
    compatibility: 'macOS / Windows / Linux の Chrome・Safari・Edge・Firefox・Brave・Arc 上の Cloudflare ダッシュボード。',
    prerequisites: [
      'Cloudflare ダッシュボードにサインインし、対象ドメイン（Zone）を開いた状態にします。',
      '画面共有時は Account ID、API トークン、オリジン IP アドレスが映らないようご注意ください。',
    ],
    steps: [
      {
        title: 'DNS レコードを開く',
        instruction: '左サイドバーで DNS を展開して Records をクリックし、A / AAAA / CNAME レコード一覧を表示します。',
        cueLabel: 'DNS → Records を開く',
        verifyHint: 'Proxy status（Proxied / DNS only / CNAME）の表示や画面切り替えを検出します。',
      },
      {
        title: 'A / CNAME のプロキシ状態を確認',
        instruction: 'Web 用レコードの雲アイコンを確認します。オレンジ雲（Proxied）は Cloudflare 経由、グレー雲（DNS only）は直接接続です。',
        cueLabel: 'A / CNAME のオレンジ雲状態を確認',
        verifyHint: 'テーブルを確認する間、表示の安定を待機します。',
      },
      {
        title: 'SSL/TLS の概要を開く',
        instruction: '左メニューの SSL/TLS から Overview を開き、オリジンサーバーとの暗号化モードを確認します。',
        cueLabel: 'SSL/TLS → Overview を開く',
        verifyHint: '暗号化モードの選択肢が表示されたことを検出します。',
      },
      {
        title: 'Full (Strict) モードを確認',
        instruction: '暗号化モードが Full (Strict) であることを確認してください。HTTPS オリジンでは Flexible を有効にしないでください。',
        cueLabel: 'モードが Full (Strict) であることを確認',
        verifyHint: 'Full (Strict) の表示と画面の安定を確認します。',
      },
    ],
  },

  'davinci-resolve-subtitle-export': {
    title: 'DaVinci Resolve 字幕付き動画書き出し',
    summary: 'Deliver（デリバー）ページへ移動し、H.264 Master MP4 プリセットと音声・字幕設定を確認してレンダーキューへ追加します。',
    appLabel: 'DaVinci Resolve',
    whenToUse: '編集後のタイムラインを、焼き込み字幕または別ファイル（SRT / WebVTT）付き MP4 として書き出す際に便利です。',
    triggerExample: 'DaVinci Resolve で字幕付きの MP4 動画を書き出す手順を教えて。',
    compatibility: 'macOS / Windows / Linux 版 DaVinci Resolve 18 / 19+（読み取り専用ガイド）。',
    prerequisites: [
      'タイムラインに有効でミュートされていない Subtitle トラックが含まれていることを確認してください。',
      '書き出し先ドライブに十分な空き容量があることを確認します。',
    ],
    steps: [
      {
        title: 'Deliver ページを開く',
        instruction: '下部ナビゲーションバー右側のロケットアイコン（Deliver）をクリックして書き出しワークスペースへ移動します。',
        cueLabel: 'Deliver ページに切り替え',
        verifyHint: '左パネルに Render Settings と Add to Render Queue が表示されたことを検出します。',
        shortcutMac: '⇧8',
        shortcutWin: 'Shift+8',
      },
      {
        title: 'H.264 Master MP4 を選択',
        instruction: '左上の Render Settings パネルで H.264 Master プリセットを選び、Format が MP4 になっているか確認します。',
        cueLabel: 'H.264 Master（MP4）を選択',
        verifyHint: 'MP4 / H.264 の表示と設定パネルの更新を検出します。',
      },
      {
        title: '音声と字幕設定を確認',
        instruction: 'Export Audio が有効なことを確認し、Subtitle Settings で Export Subtitle をオンにして「焼き込み」か「別ファイル」を選びます。',
        cueLabel: '音声・字幕の書き出しを有効化',
        verifyHint: '設定パネルのチェック変更または手動確認を検出します。',
      },
      {
        title: 'レンダーキューに追加',
        instruction: 'File Name と Location（保存先）を確認し、左下の Add to Render Queue をクリックして書き出しジョブを登録します。',
        cueLabel: 'Add to Render Queue をクリック',
        verifyHint: '右側の Render Queue パネルに新しいジョブが追加されたことを確認します。',
      },
    ],
  },

  'docker-desktop-container-logs': {
    title: 'Docker Desktop コンテナログ確認',
    summary: '終了済み・異常状態のコンテナを見つけ、最新の stdout/stderr ログとポートマッピング・終了コードを確認します。',
    appLabel: 'Docker Desktop',
    whenToUse: '起動直後に落ちるコンテナや Unhealthy 判定になったサービスの原因を素早く切り分けたいときに役立ちます。',
    triggerExample: 'Docker Desktop で停止したコンテナのログとポート設定を確認したい。',
    compatibility: 'macOS / Windows / Linux 版 Docker Desktop 4.x（読み取り専用ガイド）。',
    prerequisites: [
      'Docker Desktop を起動し、ローカルの Docker エンジンが稼働している状態にします。',
      'API キーやパスワードを含む可能性のある環境変数や生ログは外部に共有しないでください。',
    ],
    steps: [
      {
        title: 'Containers 一覧を開く',
        instruction: '左ナビゲーションの Containers をクリックし、稼働中・終了済み・異常状態のコンテナ一覧を表示します。',
        cueLabel: 'Containers 一覧を開く',
        verifyHint: 'Status、Port、Running / Exited などのステータス表示を検出します。',
      },
      {
        title: '対象コンテナを選択',
        instruction: 'Exited または Unhealthy と表示されたコンテナを探し、Port(s) 列を確認したうえで名前をクリックして詳細を開きます。',
        cueLabel: 'Exited / Unhealthy のコンテナをクリック',
        verifyHint: '詳細画面に Logs・Inspect・Exec・Files タブが表示されたことを確認します。',
      },
      {
        title: '最新ログを確認',
        instruction: 'Logs タブを開き一番下までスクロールして、起動エラー・環境変数不足・ポート競合などを確認します。',
        cueLabel: 'Logs で stdout/stderr エラーを確認',
        verifyHint: 'ログの確認中、表示の安定を待機します。',
      },
      {
        title: 'ポートマッピングを検証',
        instruction: 'Inspect タブに切り替え、ホストとコンテナのポート対応、マウント、終了コードを確認します。秘密情報の値は共有しないでください。',
        cueLabel: 'Inspect でポート設定を確認',
        verifyHint: 'Inspect パネルの Ports / Mounts / Network 情報を検出します。',
      },
    ],
  },

  'excel-pivot-table-summary': {
    title: 'Excel ピボットテーブル集計',
    summary: '見出し付きの表から新規ワークシートにピボットテーブルを作成し、行と値にフィールドを配置して集計します。',
    appLabel: 'Microsoft Excel',
    whenToUse: '元データを壊さず、複雑な関数を書かずに分類別の合計や件数をすばやく集計したいときに便利です。',
    triggerExample: 'Excel のこの表からピボットテーブルでカテゴリ集計を作る手順を教えて。',
    compatibility: 'macOS / Windows 版 Microsoft Excel 365・2021+（読み取り専用ガイド）。',
    prerequisites: [
      '1 行目に列見出しがあり、結合セルを含まない表データを開いた状態にします。',
    ],
    steps: [
      {
        title: '表内のセルをクリック',
        instruction: '見出し付きデータ範囲内の空でないセルをどれか 1 つクリックし、Excel に表全体を自動認識させます。',
        cueLabel: 'データ表内のセルを選択',
        verifyHint: 'シート上のセル選択変化を検出します。',
      },
      {
        title: '「挿入」タブへ切り替え',
        instruction: '上部リボンの「挿入（Insert）」タブをクリックします。',
        cueLabel: 'Insert リボンタブを開く',
        verifyHint: 'リボン左側に PivotTable ボタンが表示されたことを確認します。',
        shortcutWin: 'Alt+N',
      },
      {
        title: 'ピボットテーブルを作成',
        instruction: 'リボン左端の PivotTable（ピボットテーブル）をクリックし、元データを保護するため New Worksheet（新規ワークシート）を確認して OK を押します。',
        cueLabel: 'PivotTable を押して OK で作成',
        verifyHint: '作成ダイアログまたは右側のフィールド一覧パネルの表示を検出します。',
        shortcutWin: 'Alt+N, V',
      },
      {
        title: '行と値を配置',
        instruction: '右側の PivotTable Fields パネルから、分類列を Rows（行）へ、数値列を Values（値）へドラッグします。',
        cueLabel: '分類を Rows、数値を Values へ配置',
        verifyHint: 'シート側に集計テーブルが生成されたことを検出します。',
      },
    ],
  },

  'figma-auto-layout-export': {
    title: 'Figma オートレイアウトと書き出し',
    summary: '選択フレームに Auto Layout を適用し、PNG / SVG の書き出し倍率を設定して、見切れがないことを確認し保存します。',
    appLabel: 'Figma',
    whenToUse: 'バラバラのレイヤーを整ったフレームにまとめ、実装用や資料用のシャープな画像を書き出すときに最適です。',
    triggerExample: 'この Figma フレームにオートレイアウトを付けて 2x PNG で書き出したい。',
    compatibility: 'macOS / Windows / Linux 版 Figma デスクトップアプリまたはモダンブラウザ。',
    prerequisites: [
      '対象フレームの編集または書き出し権限がある Figma ファイルを開いておきます。',
    ],
    steps: [
      {
        title: '対象フレームを選択',
        instruction: 'キャンバス上または左の Layers パネルで、オートレイアウト化したいフレームやレイヤーグループをクリックします。',
        cueLabel: 'フレームまたはレイヤーを選択',
        verifyHint: '右 Design サイドバーに Auto layout 項目が表示されたことを確認します。',
      },
      {
        title: 'オートレイアウトを適用',
        instruction: '右 Design パネルの Auto layout 横の + をクリックするか Shift+A を押し、必要に応じてパディングや間隔を調整します。',
        cueLabel: 'Auto layout 横の +（Shift+A）',
        verifyHint: 'Padding・Gap・Resizing などの設定項目が表示されたことを検出します。',
        shortcutMac: '⇧A',
        shortcutWin: 'Shift+A',
      },
      {
        title: '書き出し倍率を設定',
        instruction: '右パネル下部の Export へスクロールし、+ をクリックして倍率を 2x（または 1x / 3x）、形式を PNG または SVG に選びます。',
        cueLabel: 'Export を追加（2x PNG / SVG）',
        verifyHint: '倍率・形式・Preview が表示されたことを確認します。',
      },
      {
        title: 'プレビュー確認と書き出し',
        instruction: 'プレビューで影や余白が切れていないか確認し、右下の Export ボタンをクリックしてファイルを保存します。',
        cueLabel: 'Export を押して 2x 画像を保存',
        verifyHint: '保存ダイアログの表示または書き出し完了を確認します。',
        shortcutMac: '⇧⌘E',
        shortcutWin: 'Shift+Ctrl+E',
      },
    ],
  },

  'github-desktop-resolve-merge-conflict': {
    title: 'GitHub Desktop マージコンフリクト解消',
    summary: 'リモート更新を取得し、競合ファイルを外部エディタで解消したうえで、問題なくコミットできる状態まで確認します。',
    appLabel: 'GitHub Desktop',
    whenToUse: 'ブランチの取り込みやマージで競合が起きたとき、差分を落ち着いて確認しながら安全に解消したいときに使えます。',
    triggerExample: 'GitHub Desktop で発生したマージコンフリクトを安全に解消したい。',
    compatibility: 'macOS / Windows / Linux 版 GitHub Desktop 3.x（読み取り専用ガイド）。',
    prerequisites: [
      '対象リポジトリを GitHub Desktop で開き、外部エディタを設定しておきます。',
      'マージコミットを確定する前に、必ずすべての差分を確認してください。',
    ],
    steps: [
      {
        title: 'Fetch origin を実行',
        instruction: '上部ツールバーの Fetch origin をクリックし、リモートの最新状態を取得して競合箇所を強調表示させます。',
        cueLabel: 'Fetch origin をクリック',
        verifyHint: 'ツールバーが Pull origin / Last fetched または競合表示に変わったことを検出します。',
        shortcutMac: '⇧⌘T',
        shortcutWin: 'Ctrl+Shift+T',
      },
      {
        title: '競合ファイルを確認',
        instruction: '競合ダイアログまたは左の Changes 一覧で、黄色の警告アイコンが付いたファイルをすべて確認します。',
        cueLabel: '警告アイコン付きの競合ファイルを確認',
        verifyHint: '一覧の確認中、表示の安定を待機します。',
      },
      {
        title: '外部エディタで開いて解消',
        instruction: '競合ファイル横の Open in 外部エディタボタンをクリックし、残したい内容を選んで Git 競合マーカー行をすべて削除し保存します。',
        cueLabel: 'エディタでマーカーを削除して保存',
        verifyHint: 'Resolved や No conflicts remaining の表示を確認します。',
        shortcutMac: '⇧⌘A',
        shortcutWin: 'Ctrl+Shift+A',
      },
      {
        title: 'コミット可能か確認',
        instruction: 'GitHub Desktop に戻り、競合ファイルが 0 件であることと最終差分を確認し、左下の Continue merge / Commit ボタンが有効になったかチェックします。',
        cueLabel: 'Continue merge / Commit の有効化を確認',
        verifyHint: '左下のコミットボタンが押せる状態になったことを検出します。',
      },
    ],
  },

  'obs-studio-mic-noise-suppression': {
    title: 'OBS Studio マイクノイズ抑制',
    summary: '音声ミキサーのマイクソースにノイズ抑制フィルター（RNNoise / Speex）を追加し、ファン音・打鍵音・環境ノイズを抑えます。',
    appLabel: 'OBS Studio',
    whenToUse: '配信・画面収録・オンライン会議の前に、PC ファンやエアコン、キーボード音の混入を減らしたいときに役立ちます。',
    triggerExample: 'OBS Studio でマイクに RNNoise のノイズ抑制フィルターを設定したい。',
    compatibility: 'macOS / Windows / Linux 版 OBS Studio 29+（読み取り専用ガイド）。',
    prerequisites: [
      '使用中のマイク（通常は Mic/Aux）が音声ミキサーに表示され、ミュート解除されていることを確認します。',
      '普段の声量で話しながらメーターを見て、ノイズ低減と声のクリアさのバランスを確認してください。',
    ],
    steps: [
      {
        title: 'マイクのメニューを開く',
        instruction: '下部の音声ミキサー（Audio Mixer）ドックで、Mic/Aux トラック横の三点メニューアイコンをクリックします。',
        cueLabel: '音声ミキサーの Mic/Aux メニューを開く',
        verifyHint: 'コンテキストメニューに Filters（フィルタ）が表示されたことを検出します。',
      },
      {
        title: 'フィルタを開く',
        instruction: 'メニューから Filters（フィルタ）をクリックし、マイク用の音声フィルタウィンドウを開きます。',
        cueLabel: 'Filters をクリック',
        verifyHint: '音声フィルタ設定ウィンドウが開いたことを確認します。',
      },
      {
        title: 'ノイズ抑制フィルタを追加',
        instruction: 'フィルタ画面左下の +（追加）ボタンを押し、Noise Suppression（ノイズ抑制）を選んで名前を確定します。',
        cueLabel: '+ → Noise Suppression を追加',
        verifyHint: '右側に Method / RNNoise / Speex の項目が表示されたことを検出します。',
      },
      {
        title: '方式を選んで閉じる',
        instruction: 'Method ドロップダウンで RNNoise（高品質・やや CPU 負荷あり）または Speex（軽量・抑制レベル調整可）を選び、Close を押します。',
        cueLabel: 'RNNoise（または Speex）を選んで閉じる',
        verifyHint: '選択の変更と設定パネルの安定を確認します。',
      },
    ],
  },

  'photoshop-export-transparent-png': {
    title: 'Photoshop 透過 PNG 書き出し',
    summary: '「書き出し形式（Export As）」から PNG 形式・透明部分のチェック・拡大倍率を確認して透過 PNG を保存します。',
    appLabel: 'Adobe Photoshop',
    whenToUse: 'ロゴ、ステッカー、UI アイコン、切り抜き素材などを白背景なしで透過書き出ししたいときに便利です。',
    triggerExample: 'この Photoshop 画像を 2x の透過 PNG として書き出したい。',
    compatibility: 'macOS / Windows 版 Adobe Photoshop 2024+（v25〜v27）。',
    prerequisites: [
      'キャンバスの背景が透過状態であることを確認してください（白い「背景」レイヤーがある場合は非表示またはロック解除）。',
    ],
    steps: [
      {
        title: 'ファイルメニューを開く',
        instruction: '左上メニューバーの File（ファイル）をクリックして書き出し項目を表示します。',
        cueLabel: 'File（ファイル）メニューを開く',
        verifyHint: 'ドロップダウンに Export（書き出し）項目が表示されたことを検出します。',
      },
      {
        title: '「書き出し形式...」を選択',
        instruction: 'Export にカーソルを合わせて Export As...（書き出し形式...）をクリックするか、ショートカットを押します。',
        cueLabel: 'Export → Export As... をクリック',
        verifyHint: 'Export As ダイアログが開き描画が完了したことを確認します。',
        shortcutMac: '⌥⇧⌘W',
        shortcutWin: 'Alt+Shift+Ctrl+W',
      },
      {
        title: 'PNG と透明設定を確認',
        instruction: '右側の File Settings で Format を PNG にし、Transparency（透明部分）にチェックを入れ、倍率（既定 1x、2x / 3x 選択可）を指定します。',
        cueLabel: 'PNG + 透明設定（1x / 2x / 3x）',
        verifyHint: '設定パネルの更新または手動確認を検出します。',
      },
      {
        title: '書き出して保存',
        instruction: '右下の青い Export ボタンを押して、OS の保存ダイアログで保存先フォルダーとファイル名を指定します。',
        cueLabel: 'Export を押して保存先を指定',
        verifyHint: '保存ダイアログが開いたことを検出します。',
      },
    ],
  },

  'proxmox-ve-vm-snapshot': {
    title: 'Proxmox VE 仮想マシンスナップショット',
    summary: 'Proxmox VE Web UI で変更前の安全な VM スナップショットを取得し、タスクログで TASK OK を確認します。',
    appLabel: 'Proxmox VE',
    whenToUse: 'OS アップデートやカーネル更新、設定変更の前に QEMU 仮想マシンの切り戻し点を残したいときに使えます。',
    triggerExample: 'Proxmox VE で変更前の VM スナップショットを安全に取りたい。',
    compatibility: 'macOS / Windows / Linux のモダンブラウザ上の Proxmox VE 8 / 9 Web UI。',
    prerequisites: [
      'Proxmox VE Web UI にログインし、対象の VM ID とストレージプールを事前に確認してください。',
      'インフラ操作は常に読み取り専用ガイド（L0）のため、各操作はご自身の確認で実行します。',
    ],
    steps: [
      {
        title: '対象 VM を選択',
        instruction: '左の Server View ツリーから、スナップショットを取得したい仮想マシンをクリックします。',
        cueLabel: 'Server View で対象 VM を選択',
        verifyHint: '中央カラムに Summary や Snapshots が表示されたことを確認します。',
      },
      {
        title: 'Snapshots タブを開く',
        instruction: '中央の VM メニュー一覧から Snapshots をクリックします。',
        cueLabel: 'Snapshots をクリック',
        verifyHint: 'メイン画面左上に Take Snapshot ボタンが表示されたことを検出します。',
      },
      {
        title: 'スナップショットを取得',
        instruction: 'Take Snapshot を押し、分かりやすい名前（既定：pre-change-backup）を入力し、RAM を含めるか選んで確定します。',
        cueLabel: 'Take Snapshot（pre-change-backup）',
        verifyHint: 'Include RAM を含むモーダルの表示または手動確認を検出します。',
      },
      {
        title: 'TASK OK を確認',
        instruction: '下部の Tasks ペイン（またはタスクビューアー）に TASK OK が表示され、ツリーに新スナップショットが追加されたことを確認します。',
        cueLabel: 'ログで TASK OK を確認',
        verifyHint: 'TASK OK の表示とツリー画面の安定を確認します。',
      },
    ],
  },

  'system-files-batch-rename': {
    title: 'Finder / エクスプローラー 一括リネーム',
    summary: '複数ファイルを安全に選択し、必要に応じてサブフォルダーへまとめ、拡張子を保ったまま一括で名前を変更します。',
    appLabel: 'Finder / エクスプローラー',
    whenToUse: '写真・書き出し素材・スクリーンショットなどに統一ルールや連番を一括適用したいときに便利です。',
    triggerExample: '拡張子を消さずにこれらのファイルを安全に一括リネームする方法を教えて。',
    compatibility: 'macOS Finder または Windows 10 / 11 エクスプローラー（読み取り専用ガイド）。',
    prerequisites: [
      '対象ファイルのフォルダーを開き、関係のないシステムファイルを選ばないよう注意してください。',
    ],
    steps: [
      {
        title: '複数ファイルを選択',
        instruction: '個別選択は Cmd+クリック（macOS）/ Ctrl+クリック（Windows）、連続範囲は Shift+クリックで対象だけを選びます。',
        cueLabel: 'リネーム対象のファイルだけ選択',
        verifyHint: 'ファイル一覧内の選択件数表示の変化を検出します。',
        shortcutMac: '⌘-クリック / ⇧-クリック',
        shortcutWin: 'Ctrl+クリック / Shift+クリック',
      },
      {
        title: '任意：サブフォルダーにまとめる',
        instruction: '整理しやすくするため、右クリックから「選択項目から新規フォルダ」（macOS）を選ぶか、Windows で新規フォルダーを作って移動しておきます。',
        cueLabel: 'サブフォルダーへまとめる（任意）',
        verifyHint: 'フォルダー一覧の更新または手動確認を待ちます。',
      },
      {
        title: '一括リネームを開く',
        instruction: 'macOS Finder では右クリックして「名前を変更...」を選びます。Windows エクスプローラーでは選択したまま F2 キーを押します。',
        cueLabel: '名前を変更...（Finder）/ F2（Explorer）',
        verifyHint: 'Finder のリネームダイアログまたはインライン入力欄の表示を検出します。',
        shortcutWin: 'F2',
      },
      {
        title: 'プレビューを確認して適用',
        instruction: '元の拡張子（.png / .pdf / .mp4）が残っているかプレビューで確認し、適用または Enter を押します。間違えた場合はすぐ Cmd+Z / Ctrl+Z で取り消せます。',
        cueLabel: 'プレビュー確認のうえ適用',
        verifyHint: '新しいファイル名一覧が安定して反映されたことを確認します。',
      },
    ],
  },

  'vscode-go-delve-debug': {
    title: 'VS Code Go Delve デバッグ',
    summary: 'Go ファイルのガターにブレークポイントを置き、Run and Debug から Delve を起動して変数とコールスタックを確認します。',
    appLabel: 'Visual Studio Code',
    whenToUse: 'ログ出力を増やさずに、Go の不具合箇所・goroutine スタック・条件分岐の動きを対話的に追いたいときに最適です。',
    triggerExample: 'VS Code で Delve を使ってこの Go ファイルにブレークポイントを置いてデバッグしたい。',
    compatibility: 'macOS / Windows / Linux 版 VS Code（Go 拡張機能・Delve 導入済み）。',
    prerequisites: [
      'VS Code で Go ワークスペースを開き、公式 Go 拡張機能と Delve（dlv）がインストール済みであることを確認します。',
    ],
    steps: [
      {
        title: 'ガターにブレークポイントを設定',
        instruction: '開いている .go ファイルの行番号左側の余白（ガター）をクリックし、赤いブレークポイント点を付けます（F9 キーでも可）。',
        cueLabel: '行ガターをクリックして赤点を配置',
        verifyHint: 'エディター左余白に赤いブレークポイントが表示されたことを検出します。',
        shortcutMac: 'F9',
        shortcutWin: 'F9',
      },
      {
        title: 'Run and Debug を開く',
        instruction: '左端のアクティビティバーにある「Run and Debug（再生＋虫）」アイコンをクリックします。',
        cueLabel: 'Run and Debug サイドバーを開く',
        verifyHint: '左サイドバーに Start Debugging ボタンが表示されたことを確認します。',
        shortcutMac: '⇧⌘D',
        shortcutWin: 'Ctrl+Shift+D',
      },
      {
        title: 'Delve セッションを開始',
        instruction: '緑色の Start Debugging ボタン（または F5）を押して Delve を起動し、下部ステータスバーがオレンジ色に変わるのを確認します。',
        cueLabel: 'Start Debugging（F5）をクリック',
        verifyHint: 'オレンジ色のデバッグバーと Variables / Call Stack の表示を検出します。',
        shortcutMac: 'F5',
        shortcutWin: 'F5',
      },
      {
        title: '変数とコールスタックを確認',
        instruction: '上部のデバッグツールバー（Step Over / Step Into / Continue）を使い、左側の変数・goroutine・Call Stack を確認します。',
        cueLabel: 'Variables と Call Stack を確認',
        verifyHint: 'サイドバーのデバッグ表示が更新・安定するのを待機します。',
      },
    ],
  },

  'wordpress-permalink-ssl-check': {
    title: 'WordPress パーマリンク・SSL 点検',
    summary: 'SEO 向けの「投稿名」パーマリンクを再保存して 404 を解消し、サイトヘルスで HTTPS / SSL 状態を点検します。',
    appLabel: 'WordPress 管理画面',
    whenToUse: 'サイト移行後や URL 構造の変更後に記事が 404 になったり、混在コンテンツ警告が出たときの手順です。',
    triggerExample: 'WordPress のパーマリンクを更新してサイトヘルスで HTTPS を確認したい。',
    compatibility: 'macOS / Windows / Linux の任意ブラウザ上の WordPress 6.x 管理画面。',
    prerequisites: [
      '「設定」と「ツール → サイトヘルス」にアクセスできる管理者アカウントでログインしておきます。',
    ],
    steps: [
      {
        title: '設定メニューを開く',
        instruction: '左側の暗い WordPress 管理サイドバーで Settings（設定）にカーソルを合わせるかクリックします。',
        cueLabel: 'サイドバーの Settings を開く',
        verifyHint: 'サブメニューに Permalinks（パーマリンク）が表示されたことを検出します。',
      },
      {
        title: 'パーマリンク画面を開く',
        instruction: 'Settings 内の Permalinks をクリックして URL 構造設定を開きます。',
        cueLabel: 'Permalinks をクリック',
        verifyHint: 'Permalink Settings 画面の読み込み完了を確認します。',
      },
      {
        title: '「投稿名」を確認して保存',
        instruction: 'Post name（/%postname%/）が選ばれていることを確認し、画面下部の Save Changes をクリックしてリライトルールを更新します。',
        cueLabel: 'Post name 確認後に Save Changes',
        verifyHint: '画面上部の「パーマリンク構造を更新しました」通知を検出します。',
      },
      {
        title: 'サイトヘルスで HTTPS を確認',
        instruction: 'Tools > Site Health を開き、サイトが HTTPS で稼働し SSL や混在コンテンツの警告が出ていないか確認します。',
        cueLabel: 'Tools → Site Health で HTTPS 点検',
        verifyHint: 'Site Health 画面が開かれたことを検出します。',
      },
    ],
  },
};

export const SKILLS_LOCALIZED_A: Record<'en' | 'zh' | 'zh-tw' | 'ja', LocalizedSkillCatalogMap> = {
  en: EN_SKILLS,
  zh: ZH_SKILLS,
  'zh-tw': ZH_TW_SKILLS,
  ja: JA_SKILLS,
};
