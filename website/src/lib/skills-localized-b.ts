import type { LocalizedSkillCatalogMap } from './skills-i18n-types';

export const SKILLS_LOCALIZED_B: Record<'de' | 'ko' | 'es' | 'fr', LocalizedSkillCatalogMap> = {
  de: {
    'blender-bevel-modifier-render': {
      title: 'Blender: Bevel-Modifier & Vorschau-Render',
      summary:
        'Fügt dem ausgewählten Mesh in Blender Schritt für Schritt einen Bevel-Modifier hinzu, stimmt die Anzahl der Segmente für weiche Glanzkanten ab und startet ein Kamera-Vorschaurender.',
      appLabel: 'Blender',
      whenToUse:
        'Ideal, wenn scharfe 3D-Kanten in Blender sauber abgefangen, Lichtreflexe geglättet und das Ergebnis direkt gerendert werden soll.',
      triggerExample: '„Zeig mir, wie ich in Blender einen Bevel-Modifier anlege und rendere.“',
      compatibility:
        'Blender 3.6 / 4.x unter macOS, Windows oder Linux (nutzt 2×-Zoom-Ausschnitt für dichte Icon-Leisten).',
      prerequisites: [
        'Öffne deine Szene in Blender und wähle das gewünschte Mesh-Objekt im 3D-Viewport aus.',
        'Stelle sicher, dass eine aktive Kamera in der Szene auf das Modell ausgerichtet ist.',
      ],
      steps: [
        {
          title: 'Modifikatoren-Tab öffnen',
          instruction:
            'Wähle dein Ziel-Mesh im 3D-Viewport aus und klicke in der vertikalen Eigenschaften-Leiste (Properties) rechts auf das blaue Schraubenschlüssel-Symbol für Modifiers.',
          cueLabel: 'Schritt 1: Auf das Schraubenschlüssel-Icon (Modifiers) klicken',
          verifyHint: 'Im rechten Panel erscheint die Schaltfläche „Add Modifier“.',
        },
        {
          title: 'Bevel-Modifier hinzufügen',
          instruction: 'Klicke auf Add Modifier → Generate → Bevel, um den nicht-destruktiven Kanten-Modifier anzulegen.',
          cueLabel: 'Schritt 2: Add Modifier → Generate → Bevel',
          verifyHint: 'Im Modifikatoren-Stapel wird eine neue Bevel-Karte angezeigt.',
        },
        {
          title: 'Bevel-Segmente abstimmen',
          instruction:
            'Stelle in der Bevel-Karte unter Segments den gewünschten Wert ein (Standard: 3; zulässig: 2, 3 oder 4) und prüfe die weicheren Lichtkanten im 3D-Viewport.',
          cueLabel: 'Schritt 3: Bevel Segments auf 3 (2–4) setzen',
          verifyHint: 'Die Kanten des Meshes wirken im Viewport sichtbar abgerundet.',
        },
        {
          title: 'Vorschaubild rendern',
          instruction:
            'Öffne oben das Menü Render und klicke auf Render Image — oder drücke F12 — und warte, bis sich das Blender-Render-Fenster aufgebaut hat.',
          cueLabel: 'Schritt 4: Render → Render Image (F12)',
          verifyHint: 'Das Fenster „Blender Render“ / „Render Result“ öffnet sich und das Bild wird fertiggestellt.',
          shortcutMac: 'F12',
          shortcutWin: 'F12',
        },
      ],
    },
    'cloudflare-dashboard-dns-ssl-check': {
      title: 'Cloudflare Dashboard: DNS & SSL/TLS prüfen',
      summary:
        'Führt dich schreibgeschützt durch das Cloudflare Dashboard, um zu prüfen, ob A-/CNAME-Einträge korrekt proxied sind und der SSL/TLS-Modus auf Full (Strict) steht.',
      appLabel: 'Cloudflare Dashboard (Browser)',
      whenToUse:
        'Sinnvoll beim Prüfen von Domain-DNS-Einträgen, Proxy-Status (orange/graue Wolke) und Ende-zu-Ende-HTTPS vor oder nach einem Launch.',
      triggerExample: '„Prüf mit mir meine DNS-Einträge und den SSL-Modus in Cloudflare.“',
      compatibility:
        'Cloudflare Dashboard in Chrome, Safari, Edge, Firefox, Brave oder Arc unter macOS, Windows oder Linux (reiner Lesemodus L0).',
      prerequisites: [
        'Öffne deine gewünschte Domain-Zone im Cloudflare Dashboard in einem Desktop-Browser.',
        'Teile keine Screenshots mit sichtbaren Account-IDs, API-Tokens oder Ursprungs-IP-Adressen.',
      ],
      steps: [
        {
          title: 'DNS-Einträge öffnen',
          instruction:
            'Klappe in der linken Seitenleiste der Cloudflare-Zone den Bereich DNS aus und klicke auf Records, um deine A-, AAAA- und CNAME-Einträge anzuzeigen.',
          cueLabel: 'Schritt 1: DNS → Records öffnen',
          verifyHint: 'Die DNS-Tabelle mit der Spalte Proxy status (Proxied / DNS only) ist sichtbar.',
        },
        {
          title: 'Proxied-Status von A/CNAME prüfen',
          instruction:
            'Kontrolliere deine Web-A- und CNAME-Einträge: Die orange Wolke (Proxied) leitet Traffic über Cloudflare, während die graue Wolke (DNS only) den Proxy umgeht.',
          cueLabel: 'Schritt 2: Orangene Wolke (Proxied) bei A/CNAME prüfen',
          verifyHint: 'Alle gewünschten Web-Records zeigen den geplanten Proxy-Status an.',
        },
        {
          title: 'SSL/TLS-Übersicht öffnen',
          instruction:
            'Klicke in der linken Seitenleiste auf SSL/TLS und öffne Overview, um die Verschlüsselungsverbindung zu deinem Ursprungsserver zu kontrollieren.',
          cueLabel: 'Schritt 3: SSL/TLS → Overview öffnen',
          verifyHint: 'Die Auswahlkarte für den aktuellen SSL/TLS-Verschlüsselungsmodus erscheint.',
        },
        {
          title: 'Full (Strict) bestätigen',
          instruction:
            'Bestätige, dass der Modus auf Full (Strict) steht, damit Cloudflare das Zertifikat deines Ursprungsservers Ende-zu-Ende prüft (nutze kein Flexible für HTTPS-Origins).',
          cueLabel: 'Schritt 4: SSL/TLS-Modus Full (Strict) bestätigen',
          verifyHint: 'Die Option Full (Strict) ist als aktiver Verschlüsselungsmodus markiert.',
        },
      ],
    },
    'davinci-resolve-subtitle-export': {
      title: 'DaVinci Resolve: Video mit Untertiteln exportieren',
      summary:
        'Wechselt in DaVinci Resolve auf die Deliver-Seite, wählt das H.264 Master MP4-Preset, prüft Audio- sowie Untertitel-Spuren und reiht den Export in die Render Queue ein.',
      appLabel: 'DaVinci Resolve',
      whenToUse:
        'Ideal, wenn du ein geschnittenes Video samt Untertitelspur (eingebrannt oder als separate SRT-/WebVTT-Datei) sauber als MP4 exportieren willst.',
      triggerExample: '„Hilf mir, ein MP4 mit Untertiteln in DaVinci Resolve zu exportieren.“',
      compatibility:
        'DaVinci Resolve 18/19+ unter macOS, Windows oder Linux (reiner Lese-Guide ohne Bedienungshilfen-Schreibrechte).',
      prerequisites: [
        'Stelle sicher, dass deine Timeline eine aktive, nicht stummgeschaltete Untertitelspur (Subtitle) enthält.',
        'Prüfe vorab, ob das gewünschte In-/Out-Range auf der Timeline stimmt.',
      ],
      steps: [
        {
          title: 'Deliver-Seite öffnen',
          instruction:
            'Klicke in der unteren Navigationsleiste auf das Raketen-Symbol (Deliver), um den Export-Arbeitsbereich von DaVinci Resolve zu öffnen.',
          cueLabel: 'Schritt 1: Zur Deliver-Seite wechseln',
          verifyHint: 'Links erscheinen die Bereiche Render Settings und Add to Render Queue.',
          shortcutMac: '⇧8',
          shortcutWin: 'Shift+8',
        },
        {
          title: 'H.264 Master MP4 wählen',
          instruction:
            'Wähle oben links im Bereich Render Settings das Preset H.264 Master und vergewissere dich, dass als Format MP4 eingestellt ist.',
          cueLabel: 'Schritt 2: H.264 Master (MP4) auswählen',
          verifyHint: 'Das Format-Feld bestätigt MP4 mit H.264-Codec.',
        },
        {
          title: 'Audio & Untertitel prüfen',
          instruction:
            'Prüfe in den Render Settings, ob Export Audio aktiviert ist. Scrolle danach zu Subtitle Settings, aktiviere Export Subtitle und wähle Burn into video oder As a separate file.',
          cueLabel: 'Schritt 3: Audio- & Untertitel-Export aktivieren',
          verifyHint: 'Sowohl Export Audio als auch Export Subtitle sind wie gewünscht angehakt.',
        },
        {
          title: 'Zur Render Queue hinzufügen',
          instruction:
            'Kontrolliere Dateiname und Speicherort oben in den Render Settings und klicke unten links auf Add to Render Queue, um den Exportauftrag einzureihen.',
          cueLabel: 'Schritt 4: Auf Add to Render Queue klicken',
          verifyHint: 'Der neue Auftrag taucht rechts in der Render Queue als bereit zum Rendern auf.',
        },
      ],
    },
    'docker-desktop-container-logs': {
      title: 'Docker Desktop: Container-Logs & Ports prüfen',
      summary:
        'Findet in Docker Desktop beendete oder fehlerhafte Container, liest aktuelle stdout/stderr-Protokolle von unten nach oben und überprüft Port-Zuordnungen sowie Mounts.',
      appLabel: 'Docker Desktop',
      whenToUse:
        'Perfekt bei der Fehlersuche, wenn ein Container sofort mit Exited stoppt oder den Status Unhealthy meldet.',
      triggerExample: '„Warum ist mein Container in Docker Desktop ausgestiegen? Zeig mir die Logs.“',
      compatibility:
        'Docker Desktop 4.x unter macOS, Windows oder Linux (schreibgeschützter L0-Modus ohne Schreibzugriff).',
      prerequisites: [
        'Docker Desktop muss geöffnet sein, damit deine lokalen Container sichtbar sind.',
        'Teile keine rohen Umgebungsvariablen oder Logzeilen mit API-Schlüsseln, Tokens oder Passwörtern.',
      ],
      steps: [
        {
          title: 'Containers-Ansicht öffnen',
          instruction:
            'Klicke in der linken Navigationsleiste von Docker Desktop auf Containers, um alle laufenden, beendeten und fehlerhaften Container zu sehen.',
          cueLabel: 'Schritt 1: Container-Liste öffnen',
          verifyHint: 'Die Tabelle zeigt Spalten für Status (Running / Exited) und Port(s).',
        },
        {
          title: 'Betroffenen Container auswählen',
          instruction:
            'Suche den Container mit dem Status Exited oder Unhealthy, notiere die Spalte Port(s) und klicke auf den Containernamen für die Detailansicht.',
          cueLabel: 'Schritt 2: Exited- oder Unhealthy-Container anklicken',
          verifyHint: 'Die Detailseite mit den Tabs Logs, Inspect, Exec und Files öffnet sich.',
        },
        {
          title: 'Aktuelle Logs prüfen',
          instruction:
            'Klicke auf den Tab Logs und scrolle zu den neuesten Zeilen ganz unten, um Startfehler, fehlende Umgebungsvariablen oder Port-Konflikte zu erkennen.',
          cueLabel: 'Schritt 3: stdout/stderr-Fehlerzeilen in Logs prüfen',
          verifyHint: 'Die letzten Log-Einträge stehen ruhig zur Durchsicht bereit.',
        },
        {
          title: 'Port-Zuordnungen verifizieren',
          instruction:
            'Wechsle zum Tab Inspect, um Host-zu-Container-Port-Bindungen, Volume-Mounts und den Exit-Code zu prüfen. Geheimwerte in Umgebungsvariablen nicht weitergeben.',
          cueLabel: 'Schritt 4: Port-Bindungen in Inspect bestätigen',
          verifyHint: 'Die Bereiche Ports, Mounts und Network werden im Inspect-Tab angezeigt.',
        },
      ],
    },
    'excel-pivot-table-summary': {
      title: 'Microsoft Excel: PivotTable-Auswertung erstellen',
      summary:
        'Erstellt in Microsoft Excel aus einem strukturierten Tabellenbereich eine neue PivotTable auf einem eigenen Arbeitsblatt und ordnet Zeilen sowie Werte zu.',
      appLabel: 'Microsoft Excel',
      whenToUse:
        'Wenn du größere Listen mit Spaltenüberschriften schnell nach Kategorien zusammenfassen, summieren oder vergleichen möchtest.',
      triggerExample: '„Hilf mir in Excel eine PivotTable aus dieser Tabelle zu bauen.“',
      compatibility:
        'Microsoft Excel 365 / 2021+ unter macOS oder Windows (reiner Lesemodus L0).',
      prerequisites: [
        'Deine Daten sollten saubere Spaltenüberschriften in der ersten Zeile ohne komplett leere Zwischenzeilen haben.',
      ],
      steps: [
        {
          title: 'In Datentabelle klicken',
          instruction:
            'Klicke eine beliebige nicht-leere Zelle innerhalb deines Datenbereichs an, damit Excel die gesamte Tabelle automatisch erkennt.',
          cueLabel: 'Schritt 1: Zelle in der Datentabelle auswählen',
          verifyHint: 'Die aktive Zelle liegt sichtbar im strukturierten Tabellenbereich.',
        },
        {
          title: 'Zum Reiter Einfügen wechseln',
          instruction: 'Klicke im oberen Menüband (Ribbon) auf den Reiter Insert (Einfügen).',
          cueLabel: 'Schritt 2: Reiter Insert (Einfügen) öffnen',
          verifyHint: 'Links im Menüband erscheint die Schaltfläche PivotTable.',
        },
        {
          title: 'PivotTable anlegen',
          instruction:
            'Klicke ganz links im Einfügen-Menüband auf PivotTable, bestätige die Option New Worksheet (Neues Arbeitsblatt) und klicke auf OK.',
          cueLabel: 'Schritt 3: Auf PivotTable klicken und mit OK bestätigen',
          verifyHint: 'Ein neues Blatt öffnet sich und rechts erscheint der Bereich PivotTable Fields.',
        },
        {
          title: 'Zeilen & Werte zuweisen',
          instruction:
            'Ziehe rechts im Aufgabenbereich PivotTable Fields deine Kategoriespalte in Rows (Zeilen) und deine Kennzahlenspalte in Values (Werte).',
          cueLabel: 'Schritt 4: Kategorie → Rows und Kennzahl → Values ziehen',
          verifyHint: 'Links auf dem Arbeitsblatt wird die gruppierte PivotTable-Zusammenfassung aufgebaut.',
        },
      ],
    },
    'figma-auto-layout-export': {
      title: 'Figma: Auto Layout & Export konfigurieren',
      summary:
        'Wendet in Figma Auto Layout auf einen ausgewählten Frame an und richtet einen sauberen PNG- oder SVG-Export in der gewünschten Skalierung ein.',
      appLabel: 'Figma',
      whenToUse:
        'Wenn du UI-Komponenten oder Frames sauber ausrichten, Abstände flexibel halten und gestochen scharfe Assets exportieren möchtest.',
      triggerExample: '„Zeig mir, wie ich in Figma Auto Layout aktiviere und als 2x PNG exportiere.“',
      compatibility:
        'Figma Desktop oder moderner Desktop-Browser unter macOS, Windows oder Linux (reiner L0-Leitfaden).',
      prerequisites: [
        'Öffne eine Figma-Datei mit Bearbeitungs- oder Exportrechten in Figma Desktop oder im Browser.',
      ],
      steps: [
        {
          title: 'Ziel-Frame auswählen',
          instruction:
            'Klicke auf der Figma-Arbeitsfläche oder links im Layers-Panel den Frame bzw. die Ebenengruppe an, die du zu einem Auto-Layout-Container machen willst.',
          cueLabel: 'Schritt 1: Frame oder Ebenen auswählen',
          verifyHint: 'Rechts im Design-Panel erscheinen die Layout-Eigenschaften für die Auswahl.',
        },
        {
          title: 'Auto Layout anwenden',
          instruction:
            'Klicke in der rechten Design-Seitenleiste auf das Plus-Symbol (+) neben Auto layout — oder drücke Shift+A — und passe bei Bedarf Abstände und Innenabstand an.',
          cueLabel: 'Schritt 2: + neben Auto layout klicken (Shift+A)',
          verifyHint: 'Im Design-Panel werden jetzt Padding, Gap und Resizing angezeigt.',
          shortcutMac: '⇧A',
          shortcutWin: 'Shift+A',
        },
        {
          title: 'Export-Skalierung einrichten',
          instruction:
            'Scrolle rechts im Design-Panel ganz nach unten, klicke auf das Plus-Symbol (+) neben Export, wähle die Skalierung (Standard: 2x; verfügbar: 1x, 2x, 3x) und entscheide dich für PNG oder SVG.',
          cueLabel: 'Schritt 3: Export hinzufügen (2x PNG/SVG)',
          verifyHint: 'Unter Export sind Skalierung, Dateiformat und Vorschau sichtbar.',
        },
        {
          title: 'Sauberes Asset exportieren',
          instruction:
            'Prüfe die Export-Vorschau, damit kein Rand oder Schatten abgeschnitten wird, und klicke unten rechts auf Export, um die Datei im gewünschten Ordner zu speichern.',
          cueLabel: 'Schritt 4: Auf Export klicken und Datei speichern',
          verifyHint: 'Der Speicher-Dialog des Betriebssystems öffnet sich für das exportierte Asset.',
          shortcutMac: '⇧⌘E',
          shortcutWin: 'Ctrl+Shift+E',
        },
      ],
    },
    'github-desktop-resolve-merge-conflict': {
      title: 'GitHub Desktop: Merge-Konflikte auflösen',
      summary:
        'Holt in GitHub Desktop den neuesten Stand von origin, zeigt Dateien mit Konfliktmarkierungen an, öffnet sie im externen Editor und prüft den sauberen Commit-Zustand.',
      appLabel: 'GitHub Desktop',
      whenToUse:
        'Hilfreich, wenn beim Pull oder Merge Konflikte auftreten und du jede Änderung vor dem Abschluss kontrolliert prüfen möchtest.',
      triggerExample: '„Hilf mir, diesen Merge-Konflikt in GitHub Desktop Schritt für Schritt zu lösen.“',
      compatibility:
        'GitHub Desktop 3.x unter macOS, Windows oder Linux (schreibgeschützter L0-Leitfaden).',
      prerequisites: [
        'Öffne das betroffene Repository in GitHub Desktop und halte deinen konfigurierten Code-Editor griffbereit.',
      ],
      steps: [
        {
          title: 'Origin abrufen (Fetch origin)',
          instruction:
            'Klicke in der oberen Symbolleiste auf Fetch origin, damit GitHub Desktop den Status des Remote-Branches aktualisiert und eventuelle Konflikte anzeigt.',
          cueLabel: 'Schritt 1: Auf Fetch origin klicken',
          verifyHint: 'Die Schaltfläche aktualisiert den Zeitstempel oder zeigt Konflikte bzw. Pull origin an.',
          shortcutMac: '⇧⌘T',
          shortcutWin: 'Ctrl+Shift+T',
        },
        {
          title: 'Konfliktdateien prüfen',
          instruction:
            'Sieh im Konflikt-Dialog oder in der linken Changes-Seitenleiste alle Dateien mit gelbem Warnsymbol durch, die Merge-Konflikte enthalten.',
          cueLabel: 'Schritt 2: Alle Dateien mit Konfliktwarnung prüfen',
          verifyHint: 'Jede betroffene Datei ist in der Liste klar erkennbar.',
        },
        {
          title: 'Im Editor öffnen & lösen',
          instruction:
            'Klicke neben einer Konfliktdatei auf Open in deinem externen Editor. Übernimm die gewünschten Änderungen, entferne alle Git-Konfliktmarker (current, separator, incoming) und speichere die Datei.',
          cueLabel: 'Schritt 3: Im Editor öffnen, Marker entfernen & speichern',
          verifyHint: 'GitHub Desktop meldet keine verbleibenden Konflikte mehr für die Datei.',
          shortcutMac: '⇧⌘A',
          shortcutWin: 'Ctrl+Shift+A',
        },
        {
          title: 'Commit-Bereitschaft bestätigen',
          instruction:
            'Kehre zu GitHub Desktop zurück, prüfe den finalen Diff, stelle sicher, dass null Konflikte übrig sind, und kontrolliere, dass unten links Continue merge (bzw. Commit) aktiv ist.',
          cueLabel: 'Schritt 4: Bereitschaft für Continue merge / Commit prüfen',
          verifyHint: 'Die Schaltfläche Continue merge oder Commit ist anklickbar und der Diff sieht sauber aus.',
        },
      ],
    },
    'obs-studio-mic-noise-suppression': {
      title: 'OBS Studio: Mikrofon-Rauschunterdrückung',
      summary:
        'Fügt der Mikrofonspur in OBS Studio den Audiofilter Noise Suppression (RNNoise oder Speex) hinzu, um Lüfter-, Tastatur- und Raumgeräusche deutlich zu reduzieren.',
      appLabel: 'OBS Studio',
      whenToUse:
        'Ideal vor Aufnahmen oder Streams, wenn Hintergrundrauschen vom Mikrofon gedämpft werden soll, ohne die Stimme unnatürlich klingen zu lassen.',
      triggerExample: '„Zeig mir, wie ich in OBS Studio das Rauschen von meinem Mikrofon entferne.“',
      compatibility:
        'OBS Studio 29+ unter macOS, Windows oder Linux (schreibgeschützter L0-Modus).',
      prerequisites: [
        'Stelle sicher, dass deine aktive Mikrofonspur (meist Mic/Aux) im Audio Mixer sichtbar und nicht stummgeschaltet ist.',
        'Sprich testweise normal ins Mikrofon, um Rauschunterdrückung und Stimmklarheit am Pegel zu vergleichen.',
      ],
      steps: [
        {
          title: 'Mikrofon-Menü öffnen',
          instruction:
            'Klicke unten im Dock Audio Mixer auf das Drei-Punkte-Menü neben deiner Spur Mic/Aux.',
          cueLabel: 'Schritt 1: Mic/Aux-Menü im Audio Mixer öffnen',
          verifyHint: 'Das Kontextmenü mit dem Eintrag Filters klappt auf.',
        },
        {
          title: 'Filters auswählen',
          instruction:
            'Klicke im Kontextmenü auf Filters, um das Fenster für die Audiofilter deines Mikrofons zu öffnen.',
          cueLabel: 'Schritt 2: Auf Filters klicken',
          verifyHint: 'Das Fenster „Audio Filters“ erscheint im Vordergrund.',
        },
        {
          title: 'Noise Suppression hinzufügen',
          instruction:
            'Klicke unten links im Filter-Fenster auf das Plus-Symbol (+), wähle Noise Suppression aus und bestätige den Filternamen.',
          cueLabel: 'Schritt 3: + klicken und Noise Suppression wählen',
          verifyHint: 'Rechts erscheinen die Einstellungen mit dem Dropdown Method (RNNoise / Speex).',
        },
        {
          title: 'Methode wählen & schließen',
          instruction:
            'Wähle rechts im Dropdown Method das gewünschte Verfahren (Standard: RNNoise für beste Stimmisolation bei höherer CPU-Last; Alternative: Speex für geringeren CPU-Verbrauch) und klicke auf Close.',
          cueLabel: 'Schritt 4: RNNoise oder Speex wählen und schließen',
          verifyHint: 'Der Filter Noise Suppression ist aktiv in der Liste hinterlegt.',
        },
      ],
    },
    'photoshop-export-transparent-png': {
      title: 'Adobe Photoshop: Transparentes PNG exportieren',
      summary:
        'Exportiert das geöffnete Photoshop-Dokument über Export As als transparentes PNG und überprüft Format, Alpha-Transparenz sowie Skalierungsfaktor vor dem Speichern.',
      appLabel: 'Adobe Photoshop',
      whenToUse:
        'Wenn du Logos, Sticker, Icons oder freigestellte Grafiken ohne weißen Hintergrund sauber für Web oder Präsentationen sichern willst.',
      triggerExample: '„Hilf mir, dieses Bild in Photoshop als transparentes PNG zu speichern.“',
      compatibility:
        'Adobe Photoshop 2024+ (v25–v27) unter macOS oder Windows (reiner L0-Guide).',
      prerequisites: [
        'Die Arbeitsfläche sollte einen transparenten Hintergrund haben (weiße Hintergrundebene ggf. ausblenden oder entsperren).',
      ],
      steps: [
        {
          title: 'Menü Datei öffnen',
          instruction: 'Klicke oben links in der Menüleiste auf File (Datei), um die Exportbefehle zu öffnen.',
          cueLabel: 'Schritt 1: Menü File (Datei) öffnen',
          verifyHint: 'Im geöffneten Menü ist der Eintrag Export sichtbar.',
        },
        {
          title: 'Export As… auswählen',
          instruction: 'Fahre über Export und klicke im Untermenü auf Export As… (Exportieren als…).',
          cueLabel: 'Schritt 2: Auf Export As… klicken',
          verifyHint: 'Der Dialog „Export As“ öffnet sich mit großer Bildvorschau.',
          shortcutMac: '⌥⇧⌘W',
          shortcutWin: 'Alt+Shift+Ctrl+W',
        },
        {
          title: 'PNG & Transparenz prüfen',
          instruction:
            'Stelle rechts unter File Settings das Format auf PNG, setze den Haken bei Transparency und wähle den gewünschten Skalierungsfaktor (Standard: 1x; verfügbar: 1x, 2x, 3x).',
          cueLabel: 'Schritt 3: PNG + Transparency aktivieren (1x–3x)',
          verifyHint: 'Die Vorschau zeigt ein Schachbrettmuster für transparente Bereiche.',
        },
        {
          title: 'Exportieren & speichern',
          instruction:
            'Klicke unten rechts auf die blaue Schaltfläche Export und wähle Zielordner sowie Dateiname im Speicher-Dialog deines Betriebssystems.',
          cueLabel: 'Schritt 4: Auf Export klicken und Speicherort wählen',
          verifyHint: 'Der System-Speicherdialog öffnet sich zur Bestätigung des Dateinamens.',
        },
      ],
    },
    'proxmox-ve-vm-snapshot': {
      title: 'Proxmox VE: VM-Snapshot erstellen',
      summary:
        'Erstellt in der Proxmox VE Web-UI vor riskanten Infrastruktur-Änderungen einen sauberen VM-Snapshot und bestätigt anschließend TASK OK im Aufgabenprotokoll.',
      appLabel: 'Proxmox VE Web UI',
      whenToUse:
        'Immer vor System-Updates, Kernel-Wechseln oder Konfigurationsänderungen, damit du schnell auf einen sicheren Zustand zurückrollen kannst.',
      triggerExample: '„Führ mich durch das Erstellen eines VM-Snapshots in Proxmox VE.“',
      compatibility:
        'Proxmox VE 8/9 Web-UI in jedem modernen Desktop-Browser unter macOS, Windows oder Linux (reine Leseführung L0).',
      prerequisites: [
        'Prüfe vorab die exakte VM-ID sowie den freien Speicherplatz des Ziel-Storage-Pools.',
      ],
      steps: [
        {
          title: 'Ziel-VM auswählen',
          instruction:
            'Klicke links im Ressourcenbaum (Server View) genau die virtuelle Maschine (qemu) an, von der du einen Snapshot anlegen möchtest.',
          cueLabel: 'Schritt 1: Ziel-VM in Server View anklicken',
          verifyHint: 'In der mittleren Spalte erscheinen Summary und Snapshots für diese VM.',
        },
        {
          title: 'Snapshots-Panel öffnen',
          instruction: 'Klicke in der mittleren VM-Navigationsliste auf Snapshots.',
          cueLabel: 'Schritt 2: Auf Snapshots klicken',
          verifyHint: 'Oben im Hauptbereich wird die Schaltfläche Take Snapshot sichtbar.',
        },
        {
          title: 'Snapshot anlegen',
          instruction:
            'Klicke in der Symbolleiste auf Take Snapshot, vergib einen sprechenden Namen (z. B. pre-change-backup), entscheide über Include RAM und bestätige mit Take Snapshot.',
          cueLabel: 'Schritt 3: Take Snapshot (z. B. pre-change-backup)',
          verifyHint: 'Der Snapshot-Dialog schließt sich und der Task erscheint unten in der Aufgabenliste.',
        },
        {
          title: 'TASK OK überprüfen',
          instruction:
            'Warte, bis die untere Leiste Tasks (oder der Task Viewer) TASK OK meldet, und kontrolliere, dass dein neuer Snapshot im Snapshot-Baum angezeigt wird.',
          cueLabel: 'Schritt 4: TASK OK im unteren Aufgabenprotokoll bestätigen',
          verifyHint: 'Status zeigt TASK OK und der neue Eintrag liegt sauber im Baum.',
        },
      ],
    },
    'system-files-batch-rename': {
      title: 'Finder / Explorer: Dateien stapelweise umbenennen',
      summary:
        'Hilft dir in macOS Finder oder Windows File Explorer, mehrere Dateien gezielt auszuwählen, optional in einem Unterordner zu bündeln und ohne Verlust der Dateiendung umzubenennen.',
      appLabel: 'Finder / File Explorer',
      whenToUse:
        'Wenn du Fotos, Belege, Exporte oder Projektdateien einheitlich nummerieren oder bereinigen möchtest.',
      triggerExample: '„Wie benenne ich mehrere Dateien gleichzeitig um, ohne die Endungen zu verlieren?“',
      compatibility:
        'macOS Finder oder Windows 10/11 File Explorer (reiner L0-Leitfaden ohne Bedienungshilfen-Schreibrechte).',
      prerequisites: [
        'Achte darauf, Dateiendungen wie .png, .pdf oder .mp4 unverändert zu lassen.',
      ],
      steps: [
        {
          title: 'Mehrere Dateien markieren',
          instruction:
            'Öffne den Ordner und wähle nur die Dateien aus, die umbenannt werden sollen (Cmd+Klick / Strg+Klick für einzelne Dateien oder Shift+Klick für einen Bereich). Überspringe Systemdateien.',
          cueLabel: 'Schritt 1: Ziel-Dateien markieren',
          verifyHint: 'Unten oder im Fenster ist die Anzahl der ausgewählten Elemente sichtbar.',
        },
        {
          title: 'Optional: In Unterordner bündeln',
          instruction:
            'Für bessere Übersicht kannst du die Auswahl rechtsklicken und „New Folder with Selection“ (macOS) wählen — oder unter Windows einen neuen Ordner anlegen und die Dateien hineinziehen.',
          cueLabel: 'Schritt 2: Optional in einen neuen Unterordner legen',
          verifyHint: 'Alle Dateien des Stapels liegen isoliert in einem eigenen Ordner.',
        },
        {
          title: 'Stapel-Umbenennung öffnen',
          instruction:
            'Im macOS Finder rechtsklickst du auf die Auswahl und wählst Rename… (Umbenennen…). Im Windows File Explorer drückst du bei markierter Auswahl F2 für ein fortlaufendes Muster.',
          cueLabel: 'Schritt 3: Rename… (Finder) oder F2 (Explorer)',
          verifyHint: 'Der Finder-Dialog „Rename Finder Items“ bzw. das Inline-Eingabefeld im Explorer öffnet sich.',
          shortcutWin: 'F2',
        },
        {
          title: 'Vorschau prüfen & bestätigen',
          instruction:
            'Prüfe die Vorschau der neuen Dateinamen (Endungen beibehalten) und bestätige mit Rename oder Enter. Bei Bedarf kannst du sofort mit Cmd+Z / Strg+Z rückgängig machen.',
          cueLabel: 'Schritt 4: Vorschau prüfen und Umbenennung anwenden',
          verifyHint: 'Alle markierten Dateien tragen das neue Schema mit intakten Dateiendungen.',
        },
      ],
    },
    'vscode-go-delve-debug': {
      title: 'VS Code: Go mit Delve debuggen',
      summary:
        'Setzt in Visual Studio Code einen Breakpoint in einer Go-Datei, öffnet Run and Debug, startet eine Delve-Debug-Sitzung und zeigt Variablen sowie den Call Stack an.',
      appLabel: 'Visual Studio Code',
      whenToUse:
        'Wenn du Go-Logik, Goroutinen oder unerwartete Rückgabewerte live Schritt für Schritt untersuchen willst.',
      triggerExample: '„Zeig mir, wie ich meinen Go-Code mit Delve in VS Code debugge.“',
      compatibility:
        'Visual Studio Code mit installierter Go-Erweiterung (Delve) unter macOS, Windows oder Linux.',
      prerequisites: [
        'Installiere die offizielle Go-Erweiterung in VS Code und öffne eine `.go`-Datei im Workspace.',
      ],
      steps: [
        {
          title: 'Breakpoint am Zeilenrand setzen',
          instruction:
            'Klicke links neben die Zeilennummer der gewünschten Go-Anweisung (Gutter), um einen roten Breakpoint-Punkt zu setzen (alternativ F9).',
          cueLabel: 'Schritt 1: In die Zeilenleiste klicken für roten Breakpoint',
          verifyHint: 'Links neben der Codezeile leuchtet ein roter Punkt.',
          shortcutMac: 'F9',
          shortcutWin: 'F9',
        },
        {
          title: 'Run and Debug öffnen',
          instruction:
            'Klicke ganz links in der Activity Bar auf das Symbol Run and Debug (Play-Dreieck mit Käfer).',
          cueLabel: 'Schritt 2: Run-and-Debug-Seitenleiste öffnen',
          verifyHint: 'Oben in der Seitenleiste erscheint die grüne Schaltfläche Start Debugging.',
          shortcutMac: '⇧⌘D',
          shortcutWin: 'Ctrl+Shift+D',
        },
        {
          title: 'Delve-Sitzung starten',
          instruction:
            'Klicke auf das grüne Start-Debugging-Dreieck (oder drücke F5), um Go über Delve zu starten. Die untere Statusleiste verfärbt sich dabei orange.',
          cueLabel: 'Schritt 3: Auf Start Debugging (F5) klicken',
          verifyHint: 'Die Statusleiste wird orange und links erscheinen Variables sowie Call Stack.',
          shortcutMac: 'F5',
          shortcutWin: 'F5',
        },
        {
          title: 'Variablen & Call Stack prüfen',
          instruction:
            'Nutze oben die schwebende Debug-Leiste (Step Over / Step Into / Continue), während du links laufende Goroutinen, Variablenwerte und den Call Stack prüfst.',
          cueLabel: 'Schritt 4: Variables & Call Stack inspizieren',
          verifyHint: 'Am Breakpoint sind aktuelle Variablen und der Aufrufstapel ablesbar.',
        },
      ],
    },
    'wordpress-permalink-ssl-check': {
      title: 'WordPress: Permalinks & HTTPS/SSL prüfen',
      summary:
        'Aktualisiert im WordPress-Adminbereich SEO-freundliche Permalinks (Beitragsname) zur Behebung von 404-Fehlern und prüft anschließend unter Site Health den HTTPS-/SSL-Status.',
      appLabel: 'WordPress Admin',
      whenToUse:
        'Nach Migrationen, Plugin-Änderungen oder wenn Beitragsseiten 404-Fehler liefern bzw. Mixed-Content-Warnungen geprüft werden sollen.',
      triggerExample: '„Prüf meine WordPress-Permalinks und den HTTPS-Status im Website-Zustand.“',
      compatibility:
        'WordPress 6.x Admin-Dashboard in jedem Desktop-Browser unter macOS, Windows oder Linux.',
      prerequisites: [
        'Melde dich mit Administrator-Rechten im WordPress-Adminbereich an.',
      ],
      steps: [
        {
          title: 'Menü Einstellungen öffnen',
          instruction:
            'Fahre in der dunklen linken WordPress-Admin-Seitenleiste über Settings (Einstellungen) oder klicke darauf.',
          cueLabel: 'Schritt 1: Settings in der WordPress-Seitenleiste öffnen',
          verifyHint: 'Im Untermenü wird der Link Permalinks angezeigt.',
        },
        {
          title: 'Permalinks aufrufen',
          instruction: 'Klicke unter Settings auf Permalinks, um die URL-Struktur-Optionen zu öffnen.',
          cueLabel: 'Schritt 2: Auf Permalinks klicken',
          verifyHint: 'Die Seite „Permalink Settings“ öffnet sich mit der Strukturauswahl.',
        },
        {
          title: 'Beitragsname bestätigen & speichern',
          instruction:
            'Prüfe, dass Post name (`/%postname%/`) ausgewählt ist, und klicke ganz unten auf Save Changes, um die Rewrite-Regeln neu zu schreiben.',
          cueLabel: 'Schritt 3: Post name prüfen & Save Changes klicken',
          verifyHint: 'Oben erscheint die Bestätigung „Permalink structure updated“.',
        },
        {
          title: 'HTTPS im Website-Zustand prüfen',
          instruction:
            'Öffne in der linken Seitenleiste Tools → Site Health (Werkzeuge → Website-Zustand) und prüfe, ob deine Website HTTPS ohne Mixed-Content- oder SSL-Warnungen nutzt.',
          cueLabel: 'Schritt 4: Tools → Site Health öffnen & HTTPS prüfen',
          verifyHint: 'Die Seite „Site Health“ zeigt einen sauberen HTTPS-Status ohne kritische SSL-Hinweise.',
        },
      ],
    },
  },

  ko: {
    'blender-bevel-modifier-render': {
      title: 'Blender: Bevel 모디파이어 및 미리보기 렌더',
      summary:
        'Blender에서 선택한 메시 오브젝트에 Bevel 모디파이어를 추가하고 세그먼트 수를 조정해 부드러운 하이라이트 모서리를 만든 뒤 카메라 미리보기 렌더링을 실행합니다.',
      appLabel: 'Blender',
      whenToUse:
        '날카로운 3D 모델 모서리를 비파괴 방식으로 부드럽게 다듬고 빛 반사를 바로 렌더링해 확인하고 싶을 때 유용합니다.',
      triggerExample: '“Blender에서 Bevel 모디파이어 넣고 렌더링하는 법 알려줘.”',
      compatibility:
        'macOS, Windows, Linux의 Blender 3.6 / 4.x 지원 (아이콘이 밀집된 사이드바에 2배 확대 크롭 적용).',
      prerequisites: [
        'Blender에서 작업 중인 씬을 열고 3D Viewport에서 대상 메시 오브젝트를 선택해 두세요.',
        '씬 안에 렌더링할 활성 카메라가 모델 방향을 향하고 있는지 확인하세요.',
      ],
      steps: [
        {
          title: '모디파이어 탭 열기',
          instruction:
            '3D Viewport에서 대상 메시를 선택한 다음, 오른쪽 세로 Properties 아이콘 줄에서 파란색 렌치 모양의 Modifiers 탭을 클릭하세요.',
          cueLabel: '1단계: 파란 렌치(Modifiers) 아이콘 클릭',
          verifyHint: '오른쪽 패널에 Add Modifier 버튼이 나타납니다.',
        },
        {
          title: 'Bevel 모디파이어 추가',
          instruction: 'Add Modifier → Generate → Bevel 순서로 클릭해 Bevel 모디파이어를 추가하세요.',
          cueLabel: '2단계: Add Modifier → Generate → Bevel',
          verifyHint: '모디파이어 목록에 Bevel 카드가 새로 생성됩니다.',
        },
        {
          title: 'Bevel 세그먼트 조정',
          instruction:
            'Bevel 카드에서 Segments 값을 원하는 수(기본값: 3, 선택 범위: 2, 3, 4)로 설정하고 3D Viewport에서 부드러워진 모서리 반사를 확인하세요.',
          cueLabel: '3단계: Bevel Segments를 3(2–4)으로 설정',
          verifyHint: '뷰포트에서 메시 모서리가 매끄럽게 깎여 보입니다.',
        },
        {
          title: '미리보기 이미지 렌더',
          instruction:
            '상단 Render 메뉴에서 Render Image를 클릭하거나 F12를 누른 뒤, Blender Render 창이 완료될 때까지 기다리세요.',
          cueLabel: '4단계: Render → Render Image (F12)',
          verifyHint: 'Blender Render / Render Result 창이 열리고 최종 미리보기 이미지가 표시됩니다.',
          shortcutMac: 'F12',
          shortcutWin: 'F12',
        },
      ],
    },
    'cloudflare-dashboard-dns-ssl-check': {
      title: 'Cloudflare 대시보드: DNS 및 SSL/TLS 점검',
      summary:
        'Cloudflare 대시보드에서 A/CNAME 레코드의 프록시 상태와 SSL/TLS 암호화 모드가 Full (Strict)로 설정되어 있는지 읽기 전용으로 점검합니다.',
      appLabel: 'Cloudflare Dashboard (Browser)',
      whenToUse:
        '도메인 연결 후 프록시 상태(주황/회색 구름)와 원본 서버 간 종단 간 HTTPS 설정을 안전하게 검증할 때 사용하세요.',
      triggerExample: '“Cloudflare에서 내 DNS랑 SSL 설정이 맞는지 같이 확인해줘.”',
      compatibility:
        'macOS, Windows, Linux의 Chrome, Safari, Edge, Firefox, Brave, Arc에서 동작 (읽기 전용 L0 가이드).',
      prerequisites: [
        '브라우저에서 점검할 도메인 Zone의 Cloudflare 대시보드를 열어 두세요.',
        '스크린샷 공유 시 계정 ID, API 토큰, 원본 서버 IP가 노출되지 않도록 주의하세요.',
      ],
      steps: [
        {
          title: 'DNS 레코드 열기',
          instruction:
            'Cloudflare 왼쪽 사이드바에서 DNS 메뉴를 펼친 뒤 Records를 클릭해 A, AAAA, CNAME 레코드 목록을 여세요.',
          cueLabel: '1단계: DNS → Records 열기',
          verifyHint: 'Proxy status(Proxied / DNS only) 열이 포함된 DNS 테이블이 보입니다.',
        },
        {
          title: 'A/CNAME 프록시 상태 확인',
          instruction:
            '웹용 A 또는 CNAME 레코드를 확인하세요. 주황 구름(Proxied)은 Cloudflare를 거치며, 회색 구름(DNS only)은 프록시를 우회합니다.',
          cueLabel: '2단계: A/CNAME의 주황 구름(Proxied) 상태 확인',
          verifyHint: '대상 웹 레코드가 의도한 프록시 상태로 표시되어 있습니다.',
        },
        {
          title: 'SSL/TLS 개요 열기',
          instruction:
            '왼쪽 사이드바에서 SSL/TLS를 클릭하고 Overview를 열어 원본 서버와의 연결 암호화 방식을 확인하세요.',
          cueLabel: '3단계: SSL/TLS → Overview 열기',
          verifyHint: '현재 SSL/TLS 암호화 모드 선택 화면이 표시됩니다.',
        },
        {
          title: 'Full (Strict) 모드 확인',
          instruction:
            '암호화 모드가 Full (Strict)로 선택되어 있는지 확인해 종단 간 인증서 검증이 이뤄지는지 점검하세요(HTTPS 원본에 Flexible 사용 금지).',
          cueLabel: '4단계: SSL/TLS 모드 Full (Strict) 확인',
          verifyHint: 'Full (Strict) 항목이 현재 활성 모드로 선택되어 있습니다.',
        },
      ],
    },
    'davinci-resolve-subtitle-export': {
      title: 'DaVinci Resolve: 자막 포함 영상 내보내기',
      summary:
        'DaVinci Resolve의 Deliver 페이지로 이동해 H.264 Master MP4 프리셋을 선택하고 오디오·자막 내보내기 설정을 확인한 뒤 Render Queue에 추가합니다.',
      appLabel: 'DaVinci Resolve',
      whenToUse:
        '자막이 들어간 편집본을 번인(Burn-in) 또는 별도 SRT/WebVTT 파일과 함께 안정적인 MP4로 출력할 때 유용합니다.',
      triggerExample: '“DaVinci Resolve에서 자막 포함해서 MP4로 내보내는 법 안내해줘.”',
      compatibility:
        'macOS, Windows, Linux의 DaVinci Resolve 18/19+ (접근성 쓰기 권한 없는 읽기 전용 L0 모드).',
      prerequisites: [
        'Deliver 탭을 열기 전 타임라인에 활성화된(음소거 해제된) Subtitle 트랙이 있는지 확인하세요.',
      ],
      steps: [
        {
          title: 'Deliver 페이지 열기',
          instruction:
            '하단 페이지 내비게이션 바에서 로켓 모양의 Deliver 탭을 클릭해 내보내기 작업 공간을 여세요.',
          cueLabel: '1단계: Deliver 페이지로 전환',
          verifyHint: '왼쪽에 Render Settings와 Add to Render Queue 버튼이 표시됩니다.',
          shortcutMac: '⇧8',
          shortcutWin: 'Shift+8',
        },
        {
          title: 'H.264 Master MP4 선택',
          instruction:
            '왼쪽 상단 Render Settings 패널에서 H.264 Master 프리셋을 고르고 Format이 MP4로 설정되어 있는지 확인하세요.',
          cueLabel: '2단계: H.264 Master (MP4) 선택',
          verifyHint: '출력 포맷에 MP4와 H.264 설정이 정확히 반영됩니다.',
        },
        {
          title: '오디오 및 자막 설정 확인',
          instruction:
            'Export Audio 체크 여부를 확인한 뒤 Subtitle Settings로 스크롤해 Export Subtitle을 켜고 Burn into video 또는 As a separate file 중 하나를 선택하세요.',
          cueLabel: '3단계: 오디오 및 자막 내보내기 활성화',
          verifyHint: '오디오와 자막 내보내기 옵션이 모두 의도한 대로 체크됩니다.',
        },
        {
          title: 'Render Queue에 추가',
          instruction:
            'Render Settings 상단의 파일 이름과 저장 위치를 확인하고 왼쪽 하단의 Add to Render Queue를 클릭해 작업을 등록하세요.',
          cueLabel: '4단계: Add to Render Queue 클릭',
          verifyHint: '오른쪽 Render Queue 목록에 새 작업이 준비 상태로 추가됩니다.',
        },
      ],
    },
    'docker-desktop-container-logs': {
      title: 'Docker Desktop: 컨테이너 로그 및 포트 점검',
      summary:
        'Docker Desktop에서 종료되었거나 비정상 상태인 컨테이너를 찾아 최신 stdout/stderr 로그를 확인하고 포트 매핑과 마운트를 점검합니다.',
      appLabel: 'Docker Desktop',
      whenToUse:
        '컨테이너가 Exited로 멈추거나 Unhealthy 상태가 되어 원인을 빠르게 파악해야 할 때 사용하세요.',
      triggerExample: '“Docker Desktop에서 자꾸 꺼지는 컨테이너 로그랑 포트 확인해줘.”',
      compatibility:
        'macOS, Windows, Linux의 Docker Desktop 4.x (읽기 전용 L0 모드).',
      prerequisites: [
        'Docker Desktop을 실행해 로컬 컨테이너 목록이 보이게 해 두세요.',
        'API 키, 토큰, 비밀번호가 담긴 환경 변수나 원문 로그를 외부에 그대로 붙여넣지 마세요.',
      ],
      steps: [
        {
          title: 'Containers 화면 열기',
          instruction:
            'Docker Desktop 왼쪽 사이드바에서 Containers를 클릭해 실행 중이거나 종료/비정상 상태인 모든 컨테이너를 확인하세요.',
          cueLabel: '1단계: Containers 목록 열기',
          verifyHint: 'Status(Running / Exited)와 Port(s) 열이 있는 테이블이 보입니다.',
        },
        {
          title: '문제 컨테이너 선택',
          instruction:
            'Exited 또는 Unhealthy 배지가 붙은 컨테이너를 찾고 Port(s) 정보를 확인한 뒤 이름을 클릭해 상세 화면을 여세요.',
          cueLabel: '2단계: Exited 또는 Unhealthy 컨테이너 클릭',
          verifyHint: 'Logs, Inspect, Exec, Files 탭이 있는 상세 페이지가 열립니다.',
        },
        {
          title: '최신 로그 확인',
          instruction:
            'Logs 탭을 누르고 가장 아래 최신 줄로 스크롤해 시작 오류, 누락된 환경 변수, 포트 충돌 메시지를 확인하세요.',
          cueLabel: '3단계: Logs에서 stdout/stderr 오류 줄 확인',
          verifyHint: '가장 최근 로그 출력이 화면에 안정적으로 표시됩니다.',
        },
        {
          title: '포트 매핑 검증',
          instruction:
            'Inspect 탭으로 전환해 호스트-컨테이너 포트 매핑, 볼륨 마운트, 종료 코드를 점검하세요. 환경 변수의 비밀 값은 공유하지 마세요.',
          cueLabel: '4단계: Inspect에서 포트 매핑 확인',
          verifyHint: 'Ports, Mounts, Network 메타데이터가 Inspect 탭에 표시됩니다.',
        },
      ],
    },
    'excel-pivot-table-summary': {
      title: 'Microsoft Excel: 피벗 테이블 요약 만들기',
      summary:
        'Microsoft Excel에서 표 형식 데이터 범위로부터 새 워크시트에 피벗 테이블을 생성하고 행(Rows)과 값(Values) 필드를 배치해 데이터를 요약합니다.',
      appLabel: 'Microsoft Excel',
      whenToUse:
        '머리글이 있는 스프레드시트 데이터를 카테고리별로 빠르게 묶고 합계나 개수를 계산하고 싶을 때 적합합니다.',
      triggerExample: '“Excel에서 이 데이터로 피벗 테이블 만드는 과정 알려줘.”',
      compatibility:
        'macOS 또는 Windows의 Microsoft Excel 365 / 2021+ (읽기 전용 L0 모드).',
      prerequisites: [
        '1행에 열 머리글이 있고 중간에 빈 행이 끊기지 않은 정돈된 데이터 표가 열려 있어야 합니다.',
      ],
      steps: [
        {
          title: '데이터 표 안의 셀 클릭',
          instruction:
            '머리글이 있는 데이터 범위 안의 비어 있지 않은 셀을 아무 곳이나 클릭해 Excel이 전체 표를 자동 인식하게 하세요.',
          cueLabel: '1단계: 데이터 표 내부 셀 선택',
          verifyHint: '활성 셀이 데이터 영역 내부에 선택되어 있습니다.',
        },
        {
          title: '삽입(Insert) 탭으로 이동',
          instruction: '상단 리본 메뉴에서 Insert(삽입) 탭을 클릭하세요.',
          cueLabel: '2단계: Insert 리본 탭 열기',
          verifyHint: '리본 왼쪽에 PivotTable 버튼이 나타납니다.',
        },
        {
          title: '피벗 테이블 생성',
          instruction:
            'Insert 리본 왼쪽의 PivotTable을 클릭한 다음, 원본을 덮어쓰지 않도록 New Worksheet(새 워크시트)를 선택하고 OK를 누르세요.',
          cueLabel: '3단계: PivotTable 클릭 후 OK 확인',
          verifyHint: '새 시트가 열리고 오른쪽에 PivotTable Fields 패널이 나타납니다.',
        },
        {
          title: '행 및 값 필드 지정',
          instruction:
            '오른쪽 PivotTable Fields 창에서 분류 기준 열을 Rows(행)로, 숫자 지표 열을 Values(값)로 끌어다 놓으세요.',
          cueLabel: '4단계: 분류 → Rows, 수치 → Values로 드래그',
          verifyHint: '워크시트에 그룹화된 피벗 테이블 요약 표가 표시됩니다.',
        },
      ],
    },
    'figma-auto-layout-export': {
      title: 'Figma: 오토 레이아웃 및 내보내기 설정',
      summary:
        'Figma에서 선택한 프레임에 Auto layout을 적용하고 깔끔한 해상도 배율의 PNG 또는 SVG 내보내기 구성을 설정해 저장합니다.',
      appLabel: 'Figma',
      whenToUse:
        'UI 카드나 버튼 간격을 유연하게 정리한 뒤 잘림 없는 고해상도 아이콘·배너 이미지를 추출할 때 사용하세요.',
      triggerExample: '“Figma에서 오토 레이아웃 적용하고 2x PNG로 내보내는 법 알려줘.”',
      compatibility:
        'macOS, Windows, Linux의 Figma Desktop 또는 최신 데스크톱 브라우저 (읽기 전용 L0 모드).',
      prerequisites: [
        '편집 또는 내보내기 권한이 있는 Figma 파일을 Figma Desktop이나 브라우저에서 열어 두세요.',
      ],
      steps: [
        {
          title: '대상 프레임 선택',
          instruction:
            '캔버스 또는 왼쪽 Layers 패널에서 Auto layout으로 정리할 프레임이나 레이어 그룹을 클릭하세요.',
          cueLabel: '1단계: 프레임 또는 레이어 선택',
          verifyHint: '오른쪽 Design 사이드바에 선택한 요소의 레이아웃 옵션이 표시됩니다.',
        },
        {
          title: 'Auto layout 적용',
          instruction:
            '오른쪽 Design 사이드바의 Auto layout 옆 플러스(+) 버튼을 클릭하거나 Shift+A를 눌러 Auto layout을 적용하고 필요 시 패딩과 간격을 조정하세요.',
          cueLabel: '2단계: Auto layout 옆 + 클릭 (Shift+A)',
          verifyHint: '사이드바에 Padding, Gap, Resizing 항목이 나타납니다.',
          shortcutMac: '⇧A',
          shortcutWin: 'Shift+A',
        },
        {
          title: '내보내기 배율 추가 및 설정',
          instruction:
            '오른쪽 Design 패널 맨 아래로 스크롤해 Export 옆 +를 클릭하고, 배율(기본값: 2x, 선택: 1x / 2x / 3x)과 형식(PNG 또는 SVG)을 선택하세요.',
          cueLabel: '3단계: Export 추가 (2x PNG/SVG)',
          verifyHint: '배율, 형식(PNG/SVG), 미리보기 영역이 패널에 나타납니다.',
        },
        {
          title: '깨끗한 에셋 내보내기',
          instruction:
            '미리보기에서 여백이나 그림자가 잘리지 않았는지 확인한 뒤, 오른쪽 하단의 Export 버튼을 눌러 원하는 폴더에 파일을 저장하세요.',
          cueLabel: '4단계: Export 클릭해 에셋 저장',
          verifyHint: '운영체제 파일 저장 창이 열리며 내보낼 경로를 고를 수 있습니다.',
          shortcutMac: '⇧⌘E',
          shortcutWin: 'Ctrl+Shift+E',
        },
      ],
    },
    'github-desktop-resolve-merge-conflict': {
      title: 'GitHub Desktop: 병합 충돌 해결하기',
      summary:
        'GitHub Desktop에서 origin 최신 커밋을 가져오고 충돌 파일을 확인한 뒤 외부 편집기에서 마커를 정리하고 커밋 준비 상태를 검증합니다.',
      appLabel: 'GitHub Desktop',
      whenToUse:
        '브랜치 병합이나 Pull 과정에서 Git 충돌이 발생했을 때, 변경 내역을 하나씩 확인하며 안전하게 정리하고 싶을 때 적합합니다.',
      triggerExample: '“GitHub Desktop에서 병합 충돌 해결하는 단계 알려줘.”',
      compatibility:
        'macOS, Windows, Linux의 GitHub Desktop 3.x (읽기 전용 L0 가이드).',
      prerequisites: [
        '대상 저장소를 GitHub Desktop에서 열고 연동된 외부 코드 편집기를 준비해 두세요.',
      ],
      steps: [
        {
          title: '원격 변경 사항 가져오기 (Fetch origin)',
          instruction:
            '상단 툴바의 Fetch origin을 클릭해 원격 브랜치 상태를 새로고침하고 병합 충돌 여부를 확인하세요.',
          cueLabel: '1단계: Fetch origin 클릭',
          verifyHint: '마지막 fetch 시각이 갱신되거나 충돌/Pull origin 상태가 표시됩니다.',
          shortcutMac: '⇧⌘T',
          shortcutWin: 'Ctrl+Shift+T',
        },
        {
          title: '충돌 파일 확인',
          instruction:
            '충돌 창이나 왼쪽 Changes 사이드바에서 노란색 경고 아이콘이 붙은 충돌 파일을 빠짐없이 확인하세요.',
          cueLabel: '2단계: 모든 충돌 파일 검토',
          verifyHint: '수정이 필요한 충돌 파일 목록이 한눈에 보입니다.',
        },
        {
          title: '외부 편집기에서 열어 해결',
          instruction:
            '충돌 파일 옆의 Open in 버튼을 눌러 외부 편집기에서 연 뒤, 남길 코드를 선택하고 모든 Git 충돌 마커 줄(current, separator, incoming)을 삭제해 저장하세요.',
          cueLabel: '3단계: 편집기에서 열고 마커 제거 후 저장',
          verifyHint: 'GitHub Desktop에서 해당 파일의 충돌 경고가 사라집니다.',
          shortcutMac: '⇧⌘A',
          shortcutWin: 'Ctrl+Shift+A',
        },
        {
          title: '커밋 준비 상태 확인',
          instruction:
            'GitHub Desktop으로 돌아와 남은 충돌이 0개인지 확인하고 최종 diff를 검토한 뒤, 왼쪽 하단 Continue merge(또는 Commit) 버튼이 활성화되었는지 확인하세요.',
          cueLabel: '4단계: Continue merge / Commit 준비 상태 확인',
          verifyHint: 'Continue merge 또는 Commit 버튼이 클릭 가능한 상태로 전환됩니다.',
        },
      ],
    },
    'obs-studio-mic-noise-suppression': {
      title: 'OBS Studio: 마이크 노이즈 억제 설정',
      summary:
        'OBS Studio 오디오 믹서의 마이크 트랙에 Noise Suppression 필터(RNNoise 또는 Speex)를 추가해 팬 소음, 키보드 타건음, 주변 배경 잡음을 줄입니다.',
      appLabel: 'OBS Studio',
      whenToUse:
        '방송이나 화면 녹화 전 목소리 명료도는 유지하면서 일정한 배경 소음을 깔끔하게 줄이고 싶을 때 사용하세요.',
      triggerExample: '“OBS Studio에서 마이크 배경 소음 줄이는 필터 넣어줘.”',
      compatibility:
        'macOS, Windows, Linux의 OBS Studio 29+ (읽기 전용 L0 모드).',
      prerequisites: [
        'Audio Mixer 도크에서 사용 중인 마이크 트랙(보통 Mic/Aux)이 보이고 음소거가 해제되어 있는지 확인하세요.',
        '보통 크기로 말하며 볼륨 미터 변화를 보면 잡음 감소와 음질 균형을 맞추기 쉽습니다.',
      ],
      steps: [
        {
          title: '마이크 오디오 메뉴 열기',
          instruction:
            '하단 Audio Mixer 도크에서 Mic/Aux 트랙 옆의 점 세 개(더 보기) 아이콘을 클릭하세요.',
          cueLabel: '1단계: Audio Mixer의 Mic/Aux 메뉴 열기',
          verifyHint: '컨텍스트 메뉴에 Filters 항목이 나타납니다.',
        },
        {
          title: 'Filters 선택',
          instruction: '메뉴에서 Filters를 클릭해 마이크용 오디오 필터 창을 여세요.',
          cueLabel: '2단계: Filters 클릭',
          verifyHint: 'Audio Filters 대화 상자가 열립니다.',
        },
        {
          title: 'Noise Suppression 필터 추가',
          instruction:
            '필터 창 왼쪽 하단의 플러스(+) 버튼을 클릭해 Noise Suppression을 선택하고 이름을 확인하세요.',
          cueLabel: '3단계: + 클릭 후 Noise Suppression 선택',
          verifyHint: '오른쪽에 Method(RNNoise / Speex) 설정 드롭다운이 나타납니다.',
        },
        {
          title: '방식 선택 후 닫기',
          instruction:
            '오른쪽 Method 드롭다운에서 방식을 선택하세요(기본값: 높은 음질의 RNNoise, 낮은 CPU 사용을 원하면 Speex). 설정 후 Close를 누르세요.',
          cueLabel: '4단계: RNNoise 또는 Speex 선택 후 Close 클릭',
          verifyHint: 'Noise Suppression 필터가 활성 상태로 적용됩니다.',
        },
      ],
    },
    'photoshop-export-transparent-png': {
      title: 'Adobe Photoshop: 투명 PNG 내보내기',
      summary:
        'Adobe Photoshop에서 Export As를 통해 PNG 포맷, 알파 투명도 체크, 해상도 배율을 검증한 뒤 투명 배경 PNG로 내보냅니다.',
      appLabel: 'Adobe Photoshop',
      whenToUse:
        '로고, 아이콘, 누끼 이미지를 흰 배경 없이 웹·앱·발표자료용으로 깔끔하게 저장하고 싶을 때 유용합니다.',
      triggerExample: '“Photoshop에서 투명 배경 PNG로 저장하는 법 알려줘.”',
      compatibility:
        'macOS 또는 Windows의 Adobe Photoshop 2024+ (v25–v27, 읽기 전용 L0 가이드).',
      prerequisites: [
        '캔버스 배경이 투명한 상태인지 확인하세요(흰색 Background 레이어가 있으면 눈 아이콘으로 숨기거나 잠금 해제).',
      ],
      steps: [
        {
          title: 'File 메뉴 열기',
          instruction: '상단 왼쪽 메뉴 바에서 File(파일)을 클릭해 내보내기 메뉴에 접근하세요.',
          cueLabel: '1단계: File 메뉴 열기',
          verifyHint: '드롭다운 메뉴에 Export 항목이 나타납니다.',
        },
        {
          title: 'Export As… 선택',
          instruction: 'Export 위로 마우스를 올린 다음 하위 메뉴에서 Export As…를 클릭하세요.',
          cueLabel: '2단계: Export As… 클릭',
          verifyHint: 'Export As 미리보기 창이 열립니다.',
          shortcutMac: '⌥⇧⌘W',
          shortcutWin: 'Alt+Shift+Ctrl+W',
        },
        {
          title: 'PNG 및 투명도 확인',
          instruction:
            '오른쪽 File Settings에서 Format을 PNG로 지정하고 Transparency에 체크한 뒤 배율(기본값: 1x, 선택: 1x / 2x / 3x)을 고르세요.',
          cueLabel: '3단계: PNG 및 Transparency 켜기 (1x–3x)',
          verifyHint: '미리보기의 투명 영역이 체크무늬로 표시됩니다.',
        },
        {
          title: '내보내기 및 저장',
          instruction:
            '오른쪽 하단의 파란색 Export 버튼을 클릭하고 운영체제 저장 창에서 폴더와 파일 이름을 직접 선택하세요.',
          cueLabel: '4단계: Export 클릭 및 저장 경로 확인',
          verifyHint: '파일 이름을 확정하는 시스템 저장 대화 상자가 열립니다.',
        },
      ],
    },
    'proxmox-ve-vm-snapshot': {
      title: 'Proxmox VE: VM 스냅샷 생성',
      summary:
        'Proxmox VE 웹 UI에서 작업 전 안전한 VM 스냅샷을 생성하고 하단 작업 로그에서 TASK OK 상태를 확인합니다.',
      appLabel: 'Proxmox VE Web UI',
      whenToUse:
        'OS 업그레이드나 서비스 설정 변경 전 복구 지점을 만들어 두고 싶을 때 안전하게 따라 할 수 있습니다.',
      triggerExample: '“Proxmox VE에서 VM 스냅샷 찍는 절차 안내해줘.”',
      compatibility:
        'macOS, Windows, Linux의 최신 데스크톱 브라우저에서 Proxmox VE 8/9 웹 UI 지원 (읽기 전용 L0).',
      prerequisites: [
        '실행 전 대상 VM ID와 스냅샷을 저장할 스토리지 풀의 여유 공간을 먼저 확인하세요.',
      ],
      steps: [
        {
          title: '대상 VM 선택',
          instruction:
            '왼쪽 Server View 리소스 트리에서 스냅샷을 만들 대상 가상 머신(qemu)을 클릭하세요.',
          cueLabel: '1단계: Server View에서 대상 VM 선택',
          verifyHint: '가운데 탐색 열에 Summary와 Snapshots 메뉴가 표시됩니다.',
        },
        {
          title: 'Snapshots 탭 열기',
          instruction: '가운데 VM 메뉴 목록에서 Snapshots를 클릭하세요.',
          cueLabel: '2단계: Snapshots 클릭',
          verifyHint: '상단 툴바에 Take Snapshot 버튼이 나타납니다.',
        },
        {
          title: 'Take Snapshot 실행',
          instruction:
            'Take Snapshot 버튼을 누르고 이름(예: pre-change-backup)을 입력한 뒤 RAM 포함 여부를 선택하고 Take Snapshot으로 확정하세요.',
          cueLabel: '3단계: Take Snapshot (예: pre-change-backup)',
          verifyHint: '대화 상자가 닫히고 하단 Tasks 목록에 스냅샷 작업이 시작됩니다.',
        },
        {
          title: 'TASK OK 확인',
          instruction:
            '하단 Tasks 창(또는 Task Viewer)에 TASK OK가 표시될 때까지 기다리고, 스냅샷 트리에 새 스냅샷이 올라왔는지 확인하세요.',
          cueLabel: '4단계: 하단 작업 로그에서 TASK OK 확인',
          verifyHint: '작업 상태에 TASK OK가 표시되고 트리에 새 항목이 보입니다.',
        },
      ],
    },
    'system-files-batch-rename': {
      title: 'Finder / 파일 탐색기: 파일 일괄 이름 바꾸기',
      summary:
        'macOS Finder 또는 Windows 파일 탐색기에서 여러 파일을 선택해 선택적으로 하위 폴더로 모은 뒤 확장자를 유지한 채 안전하게 일괄 변경합니다.',
      appLabel: 'Finder / File Explorer',
      whenToUse:
        '사진, 문서, 영상 클립 등을 확장자 손상 없이 깔끔한 번호 규칙으로 정리하고 싶을 때 유용합니다.',
      triggerExample: '“파일 확장자 안 깨지게 여러 파일 이름 한꺼번에 바꾸는 법 알려줘.”',
      compatibility:
        'macOS Finder 또는 Windows 10/11 파일 탐색기 (읽기 전용 L0 모드).',
      prerequisites: [
        '`.png`, `.pdf`, `.mp4` 같은 원본 파일 확장자가 바뀌지 않도록 미리 주의하세요.',
      ],
      steps: [
        {
          title: '여러 파일 선택',
          instruction:
            '폴더를 열고 이름을 바꿀 파일만 선택하세요(개별: Cmd+클릭 / Ctrl+클릭, 연속 범위: Shift+클릭). 무관한 시스템 파일은 제외하세요.',
          cueLabel: '1단계: 바꿀 파일 선택',
          verifyHint: '선택된 항목 개수가 창 하단 등에 표시됩니다.',
        },
        {
          title: '선택 사항: 하위 폴더로 묶기',
          instruction:
            '깔끔하게 관리하려면 선택 영역을 우클릭해 New Folder with Selection(macOS)을 누르거나, Windows에서 새 폴더를 만들어 파일들을 먼저 옮기세요.',
          cueLabel: '2단계: 새 하위 폴더로 묶기(선택 사항)',
          verifyHint: '대상 파일들이 별도 폴더 안에 모여 있습니다.',
        },
        {
          title: '일괄 이름 바꾸기 열기',
          instruction:
            'macOS Finder에서는 선택한 파일을 우클릭해 Rename…을 고르고, Windows 파일 탐색기에서는 선택한 상태로 F2를 눌러 번호 패턴을 적용하세요.',
          cueLabel: '3단계: Rename… (Finder) 또는 F2 (탐색기)',
          verifyHint: 'Finder의 이름 변경 창이나 탐색기의 인라인 입력창이 열립니다.',
          shortcutWin: 'F2',
        },
        {
          title: '미리보기 및 적용',
          instruction:
            '새 파일명 미리보기에서 확장자가 유지되는지 확인하고 Rename 또는 Enter를 눌러 적용하세요. 실수 시 즉시 Cmd+Z / Ctrl+Z로 되돌릴 수 있습니다.',
          cueLabel: '4단계: 미리보기 확인 후 일괄 변경 적용',
          verifyHint: '선택한 모든 파일이 확장자를 유지한 채 새 이름으로 변경됩니다.',
        },
      ],
    },
    'vscode-go-delve-debug': {
      title: 'VS Code: Delve로 Go 디버깅하기',
      summary:
        'Visual Studio Code에서 Go 파일에 중단점을 찍고 Run and Debug를 열어 Delve 디버깅 세션을 시작한 뒤 변수와 Call Stack을 확인합니다.',
      appLabel: 'Visual Studio Code',
      whenToUse:
        'Go 코드의 실행 흐름, 고루틴 상태, 변수 값을 한 줄씩 추적하며 버그를 찾을 때 적합합니다.',
      triggerExample: '“VS Code에서 Go 코드를 Delve로 디버깅하는 방법 알려줘.”',
      compatibility:
        'Go 확장(Delve)이 설치된 macOS, Windows, Linux용 Visual Studio Code.',
      prerequisites: [
        'VS Code에 공식 Go 확장을 설치하고 디버깅할 `.go` 파일을 열어 두세요.',
      ],
      steps: [
        {
          title: '편집기 여백에 중단점 설정',
          instruction:
            'Go 코드 구문 왼쪽의 줄 번호 여백(gutter)을 클릭해 빨간색 중단점(breakpoint)을 추가하세요.',
          cueLabel: '1단계: 줄 여백 클릭해 빨간 중단점 추가',
          verifyHint: '해당 줄 왼쪽에 빨간 점이 표시됩니다.',
          shortcutMac: 'F9',
          shortcutWin: 'F9',
        },
        {
          title: 'Run and Debug 열기',
          instruction:
            '왼쪽 Activity Bar에서 재생-벌레 모양의 Run and Debug 아이콘을 클릭하세요.',
          cueLabel: '2단계: Run and Debug 사이드바 열기',
          verifyHint: '사이드바 상단에 초록색 Start Debugging 버튼이 보입니다.',
          shortcutMac: '⇧⌘D',
          shortcutWin: 'Ctrl+Shift+D',
        },
        {
          title: 'Delve 세션 시작',
          instruction:
            '초록색 Start Debugging 삼각형을 클릭하거나 F5를 눌러 Delve로 Go 실행을 시작하고, 하단 상태 표시줄이 주황색으로 바뀌는지 확인하세요.',
          cueLabel: '3단계: Start Debugging (F5) 클릭',
          verifyHint: '하단 상태 표시줄이 주황색으로 바뀌고 Variables / Call Stack이 표시됩니다.',
          shortcutMac: 'F5',
          shortcutWin: 'F5',
        },
        {
          title: '변수 및 Call Stack 확인',
          instruction:
            '상단 플로팅 디버그 툴바(Step Over / Step Into / Continue)로 단계를 이동하면서 왼쪽에서 실시간 고루틴과 Variables, Call Stack을 점검하세요.',
          cueLabel: '4단계: Variables 및 Call Stack 점검',
          verifyHint: '중단점에서 현재 변수 값과 호출 스택이 정확히 나타납니다.',
        },
      ],
    },
    'wordpress-permalink-ssl-check': {
      title: 'WordPress: 고유주소 및 HTTPS/SSL 점검',
      summary:
        'WordPress 관리자 화면에서 SEO 친화적 고유주소(Post name)를 저장해 404 문제를 해소하고, 사이트 건강에서 HTTPS/SSL 상태를 확인합니다.',
      appLabel: 'WordPress Admin',
      whenToUse:
        '사이트 이전 후 글 페이지가 404로 뜨거나 혼합 콘텐츠(Mixed Content) 및 SSL 경고를 확인해야 할 때 유용합니다.',
      triggerExample: '“WordPress 고유주소 404랑 HTTPS 상태 좀 같이 점검해줘.”',
      compatibility:
        'macOS, Windows, Linux의 모든 데스크톱 브라우저에서 WordPress 6.x 관리자 대시보드 지원.',
      prerequisites: [
        '관리자 권한 계정으로 WordPress 대시보드에 로그인해 두세요.',
      ],
      steps: [
        {
          title: '설정 메뉴 열기',
          instruction:
            '왼쪽 어두운 WordPress 관리자 사이드바에서 Settings(설정)에 마우스를 올리거나 클릭하세요.',
          cueLabel: '1단계: 사이드바의 Settings 열기',
          verifyHint: '하위 메뉴에 Permalinks(고유주소) 링크가 나타납니다.',
        },
        {
          title: '고유주소 페이지 열기',
          instruction: 'Settings 아래의 Permalinks를 클릭해 URL 구조 설정 화면을 여세요.',
          cueLabel: '2단계: Permalinks 클릭',
          verifyHint: 'Permalink Settings 페이지가 표시됩니다.',
        },
        {
          title: '글 이름 확인 및 저장',
          instruction:
            'Post name(`/%postname%/`)이 선택되어 있는지 확인하고 맨 아래 Save Changes를 클릭해 rewrite 규칙을 갱신하세요.',
          cueLabel: '3단계: Post name 확인 후 Save Changes 클릭',
          verifyHint: '상단에 “Permalink structure updated” 알림이 나타납니다.',
        },
        {
          title: '사이트 건강에서 HTTPS 확인',
          instruction:
            'Tools → Site Health(도구 → 사이트 건강)를 열어 혼합 콘텐츠나 SSL 경고 없이 HTTPS가 정상 동작하는지 확인하세요.',
          cueLabel: '4단계: Tools → Site Health 열고 HTTPS 점검',
          verifyHint: 'Site Health 화면에서 HTTPS 관련 치명적 경고가 없음을 확인할 수 있습니다.',
        },
      ],
    },
  },

  es: {
    'blender-bevel-modifier-render': {
      title: 'Blender: modificador Bevel y render de vista previa',
      summary:
        'Te guía paso a paso en Blender para añadir un modificador Bevel a la malla seleccionada, ajustar los segmentos para lograr brillos suaves en los bordes y lanzar un render de cámara.',
      appLabel: 'Blender',
      whenToUse:
        'Úsalo cuando quieras biselar aristas duras de forma no destructiva en Blender y comprobar el resultado con un render rápido.',
      triggerExample: '«Enséñame a añadir un modificador Bevel y renderizar en Blender.»',
      compatibility:
        'Blender 3.6 / 4.x en macOS, Windows o Linux (aplica recorte con zoom 2× para barras de iconos densas).',
      prerequisites: [
        'Abre tu escena en Blender y selecciona la malla objetivo en el 3D Viewport.',
        'Asegúrate de tener una cámara activa encuadrando el objeto.',
      ],
      steps: [
        {
          title: 'Abrir la pestaña Modifiers',
          instruction:
            'Selecciona la malla en el 3D Viewport y haz clic en el icono azul de llave inglesa (Modifiers) en la barra vertical de Properties a la derecha.',
          cueLabel: 'Paso 1: Haz clic en el icono de llave inglesa (Modifiers)',
          verifyHint: 'En el panel derecho aparece el botón Add Modifier.',
        },
        {
          title: 'Añadir modificador Bevel',
          instruction: 'Haz clic en Add Modifier → Generate → Bevel para crear el biselado no destructivo.',
          cueLabel: 'Paso 2: Add Modifier → Generate → Bevel',
          verifyHint: 'Aparece una nueva tarjeta Bevel en la pila de modificadores.',
        },
        {
          title: 'Ajustar los segmentos',
          instruction:
            'En la tarjeta Bevel, ajusta Segments al valor deseado (predeterminado: 3; valores permitidos: 2, 3 o 4) y revisa los bordes suavizados en el 3D Viewport.',
          cueLabel: 'Paso 3: Ajusta Bevel Segments a 3 (2–4)',
          verifyHint: 'Las aristas del modelo muestran reflejos más suaves en el visor.',
        },
        {
          title: 'Renderizar imagen de vista previa',
          instruction:
            'Abre el menú superior Render y haz clic en Render Image —o pulsa F12— y espera a que termine la ventana Blender Render.',
          cueLabel: 'Paso 4: Render → Render Image (F12)',
          verifyHint: 'Se abre la ventana Blender Render / Render Result y finaliza el renderizado.',
          shortcutMac: 'F12',
          shortcutWin: 'F12',
        },
      ],
    },
    'cloudflare-dashboard-dns-ssl-check': {
      title: 'Panel de Cloudflare: revisión de DNS y SSL/TLS',
      summary:
        'Te guía en modo de solo lectura por el panel de Cloudflare para confirmar que los registros A/CNAME usan proxy y que SSL/TLS está configurado en Full (Strict).',
      appLabel: 'Cloudflare Dashboard (Browser)',
      whenToUse:
        'Ideal para auditar tus registros DNS, el estado de proxy (nube naranja o gris) y el cifrado HTTPS extremo a extremo antes o después de un despliegue.',
      triggerExample: '«Revisa conmigo los registros DNS y el modo SSL en Cloudflare.»',
      compatibility:
        'Panel de Cloudflare en Chrome, Safari, Edge, Firefox, Brave o Arc en macOS, Windows o Linux (solo lectura L0).',
      prerequisites: [
        'Abre tu zona de dominio en el panel de Cloudflare desde un navegador de escritorio.',
        'Evita compartir capturas donde se vean IDs de cuenta, tokens de API o la IP de tu servidor origen.',
      ],
      steps: [
        {
          title: 'Abrir DNS Records',
          instruction:
            'En la barra lateral izquierda de Cloudflare, despliega DNS y haz clic en Records para revisar tus registros A, AAAA y CNAME.',
          cueLabel: 'Paso 1: Abre DNS → Records',
          verifyHint: 'Se muestra la tabla DNS con la columna Proxy status (Proxied / DNS only).',
        },
        {
          title: 'Comprobar estado Proxied en A/CNAME',
          instruction:
            'Revisa tus registros web A o CNAME: la nube naranja (Proxied) enruta el tráfico por Cloudflare, mientras que la gris (DNS only) evita el proxy.',
          cueLabel: 'Paso 2: Verifica la nube naranja (Proxied) en A/CNAME',
          verifyHint: 'Los registros web muestran el estado de proxy que esperabas.',
        },
        {
          title: 'Abrir SSL/TLS Overview',
          instruction:
            'Haz clic en SSL/TLS en el menú izquierdo y abre Overview para revisar cómo cifra Cloudflare la conexión con tu servidor origen.',
          cueLabel: 'Paso 3: Abre SSL/TLS → Overview',
          verifyHint: 'Aparece el selector del modo de cifrado SSL/TLS actual.',
        },
        {
          title: 'Confirmar modo Full (Strict)',
          instruction:
            'Confirma que el modo esté en Full (Strict) para que Cloudflare valide el certificado de tu origen extremo a extremo (no actives Flexible con orígenes HTTPS).',
          cueLabel: 'Paso 4: Confirma que SSL/TLS está en Full (Strict)',
          verifyHint: 'La opción Full (Strict) figura como modo de cifrado activo.',
        },
      ],
    },
    'davinci-resolve-subtitle-export': {
      title: 'DaVinci Resolve: exportar vídeo con subtítulos',
      summary:
        'Cambia a la página Deliver en DaVinci Resolve, elige el ajuste H.264 Master MP4, verifica el audio y los subtítulos y envía el trabajo a la Render Queue.',
      appLabel: 'DaVinci Resolve',
      whenToUse:
        'Perfecto cuando quieres exportar un vídeo MP4 con subtítulos incrustados o como archivo independiente SRT/WebVTT.',
      triggerExample: '«Guíame para exportar un vídeo con subtítulos desde DaVinci Resolve.»',
      compatibility:
        'DaVinci Resolve 18/19+ en macOS, Windows o Linux (guía de solo lectura L0 sin escritura de Accesibilidad).',
      prerequisites: [
        'Comprueba que tu línea de tiempo tenga una pista Subtitle activa y sin silenciar antes de abrir Deliver.',
      ],
      steps: [
        {
          title: 'Abrir la página Deliver',
          instruction:
            'Haz clic en el icono de cohete Deliver en la barra inferior para entrar al espacio de exportación de DaVinci Resolve.',
          cueLabel: 'Paso 1: Cambia a la página Deliver',
          verifyHint: 'A la izquierda aparecen Render Settings y Add to Render Queue.',
          shortcutMac: '⇧8',
          shortcutWin: 'Shift+8',
        },
        {
          title: 'Elegir H.264 Master MP4',
          instruction:
            'En la parte superior izquierda de Render Settings, selecciona el preset H.264 Master y verifica que Format esté en MP4.',
          cueLabel: 'Paso 2: Elige H.264 Master (MP4)',
          verifyHint: 'El formato confirma MP4 con códec H.264.',
        },
        {
          title: 'Revisar audio y subtítulos',
          instruction:
            'Verifica que Export Audio esté marcado, baja hasta Subtitle Settings, activa Export Subtitle y elige Burn into video o As a separate file.',
          cueLabel: 'Paso 3: Activa la exportación de audio y subtítulos',
          verifyHint: 'Tanto Export Audio como Export Subtitle quedan marcados según lo necesario.',
        },
        {
          title: 'Añadir a Render Queue',
          instruction:
            'Confirma File Name y Location en la parte superior de Render Settings y haz clic en Add to Render Queue abajo a la izquierda.',
          cueLabel: 'Paso 4: Haz clic en Add to Render Queue',
          verifyHint: 'El trabajo aparece listo en la cola de renderizado de la derecha.',
        },
      ],
    },
    'docker-desktop-container-logs': {
      title: 'Docker Desktop: registros y puertos de contenedores',
      summary:
        'Localiza en Docker Desktop un contenedor detenido o con error de salud, revisa sus logs recientes de stdout/stderr y verifica los puertos asignados.',
      appLabel: 'Docker Desktop',
      whenToUse:
        'Muy útil cuando un contenedor se cierra con Exited o marca Unhealthy y necesitas detectar la causa raíz.',
      triggerExample: '«Ayúdame a revisar los logs y puertos de mi contenedor caído en Docker Desktop.»',
      compatibility:
        'Docker Desktop 4.x en macOS, Windows o Linux (guía L0 de solo lectura).',
      prerequisites: [
        'Abre Docker Desktop para ver el estado de tus contenedores locales.',
        'No pegues variables de entorno ni líneas de log que contengan claves API, tokens o contraseñas.',
      ],
      steps: [
        {
          title: 'Abrir la vista Containers',
          instruction:
            'Haz clic en Containers en la barra lateral izquierda de Docker Desktop para ver contenedores en ejecución, detenidos o con fallo.',
          cueLabel: 'Paso 1: Abre la lista de Containers',
          verifyHint: 'La tabla muestra columnas de Status (Running / Exited) y Port(s).',
        },
        {
          title: 'Seleccionar el contenedor afectado',
          instruction:
            'Localiza el contenedor marcado como Exited o Unhealthy, anota su columna Port(s) y haz clic en el nombre para ver los detalles.',
          cueLabel: 'Paso 2: Haz clic en el contenedor Exited o Unhealthy',
          verifyHint: 'Se abre el detalle con las pestañas Logs, Inspect, Exec y Files.',
        },
        {
          title: 'Inspeccionar los logs recientes',
          instruction:
            'Abre la pestaña Logs y baja hasta las últimas líneas para localizar errores de arranque, variables ausentes o conflictos de puertos.',
          cueLabel: 'Paso 3: Revisa errores stdout/stderr en Logs',
          verifyHint: 'Las líneas más recientes de salida quedan visibles en pantalla.',
        },
        {
          title: 'Verificar el mapeo de puertos',
          instruction:
            'Cambia a la pestaña Inspect para comprobar los puertos Host-Contenedor, los volúmenes montados y el código de salida. No compartas valores secretos de entorno.',
          cueLabel: 'Paso 4: Confirma los puertos en Inspect',
          verifyHint: 'Las secciones Ports, Mounts y Network son visibles en Inspect.',
        },
      ],
    },
    'excel-pivot-table-summary': {
      title: 'Microsoft Excel: crear resumen con tabla dinámica',
      summary:
        'Crea en Microsoft Excel una tabla dinámica en una hoja nueva a partir de un rango tabular y organiza los campos Rows y Values.',
      appLabel: 'Microsoft Excel',
      whenToUse:
        'Úsalo cuando necesites agrupar, sumar o resumir rápidamente una hoja con columnas con encabezados.',
      triggerExample: '«Explícame cómo hacer una tabla dinámica en Excel con estos datos.»',
      compatibility:
        'Microsoft Excel 365 / 2021+ en macOS o Windows (modo guía de solo lectura L0).',
      prerequisites: [
        'Asegúrate de que tu tabla tenga encabezados claros en la fila 1 y sin filas totalmente vacías en medio.',
      ],
      steps: [
        {
          title: 'Hacer clic dentro de la tabla',
          instruction:
            'Haz clic en cualquier celda con datos dentro de tu rango con encabezados para que Excel detecte la tabla completa.',
          cueLabel: 'Paso 1: Selecciona una celda dentro de tus datos',
          verifyHint: 'La celda activa queda situada dentro de la tabla estructurada.',
        },
        {
          title: 'Ir a la pestaña Insertar',
          instruction: 'Haz clic en la pestaña Insert (Insertar) en la cinta superior de Excel.',
          cueLabel: 'Paso 2: Abre la pestaña Insert',
          verifyHint: 'En el extremo izquierdo de la cinta aparece el botón PivotTable.',
        },
        {
          title: 'Crear la tabla dinámica',
          instruction:
            'Pulsa PivotTable a la izquierda, confirma la opción New Worksheet (Nueva hoja de cálculo) y haz clic en OK.',
          cueLabel: 'Paso 3: Pulsa PivotTable y confirma OK',
          verifyHint: 'Se crea una hoja nueva con el panel PivotTable Fields a la derecha.',
        },
        {
          title: 'Asignar filas y valores',
          instruction:
            'En el panel derecho PivotTable Fields, arrastra tu columna de categoría a Rows (Filas) y la métrica numérica a Values (Valores).',
          cueLabel: 'Paso 4: Arrastra categoría a Rows y métrica a Values',
          verifyHint: 'La tabla dinámica agrupada se actualiza al instante en la hoja.',
        },
      ],
    },
    'figma-auto-layout-export': {
      title: 'Figma: Auto layout y exportación nítida',
      summary:
        'Aplica Auto layout al frame seleccionado en Figma y configura la exportación escalada a PNG o SVG sin recortes.',
      appLabel: 'Figma',
      whenToUse:
        'Cuando quieras ordenar componentes con espaciado automático y exportar recursos nítidos para web o pantallas Retina.',
      triggerExample: '«Ayúdame a aplicar Auto layout en Figma y exportar un PNG a 2x.»',
      compatibility:
        'Figma Desktop o navegador moderno de escritorio en macOS, Windows o Linux (solo lectura L0).',
      prerequisites: [
        'Abre un archivo de Figma donde tengas permisos de edición o exportación.',
      ],
      steps: [
        {
          title: 'Seleccionar el frame objetivo',
          instruction:
            'Haz clic en el frame o grupo de capas en el lienzo de Figma (o en el panel izquierdo Layers) que quieras convertir en contenedor Auto layout.',
          cueLabel: 'Paso 1: Selecciona el frame o grupo de capas',
          verifyHint: 'En el panel derecho Design aparecen las opciones de diseño de la selección.',
        },
        {
          title: 'Aplicar Auto layout',
          instruction:
            'En la barra lateral derecha Design, pulsa el botón + junto a Auto layout —o presiona Shift+A— y ajusta padding o separación si hace falta.',
          cueLabel: 'Paso 2: Pulsa + junto a Auto layout (Shift+A)',
          verifyHint: 'Se muestran los controles Padding, Gap y Resizing en el panel derecho.',
          shortcutMac: '⇧A',
          shortcutWin: 'Shift+A',
        },
        {
          title: 'Configurar escala de exportación',
          instruction:
            'Baja hasta el final del panel Design, pulsa + junto a Export, elige la escala (predeterminada: 2x; opciones: 1x, 2x, 3x) y selecciona formato PNG o SVG.',
          cueLabel: 'Paso 3: Añade Export (2x PNG/SVG)',
          verifyHint: 'Quedan visibles la escala, el formato PNG/SVG y la vista previa.',
        },
        {
          title: 'Exportar recurso limpio',
          instruction:
            'Comprueba en la vista previa que ningún borde o sombra quede cortado y pulsa el botón Export abajo a la derecha para guardar el archivo.',
          cueLabel: 'Paso 4: Pulsa Export para guardar el archivo',
          verifyHint: 'Se abre el cuadro de guardado del sistema para elegir carpeta y nombre.',
          shortcutMac: '⇧⌘E',
          shortcutWin: 'Ctrl+Shift+E',
        },
      ],
    },
    'github-desktop-resolve-merge-conflict': {
      title: 'GitHub Desktop: resolver conflictos de fusión',
      summary:
        'Actualiza el estado desde origin en GitHub Desktop, revisa los archivos en conflicto, ábrelos en tu editor externo para limpiar los marcadores y valida que el commit esté listo.',
      appLabel: 'GitHub Desktop',
      whenToUse:
        'Cuando un merge o pull deja archivos marcados con conflicto y quieres inspeccionar cada diferencia antes de confirmar el commit.',
      triggerExample: '«Guíame para resolver este conflicto de Git en GitHub Desktop.»',
      compatibility:
        'GitHub Desktop 3.x en macOS, Windows o Linux (guía de solo lectura L0).',
      prerequisites: [
        'Abre el repositorio en GitHub Desktop y ten configurado tu editor de código externo.',
      ],
      steps: [
        {
          title: 'Traer cambios (Fetch origin)',
          instruction:
            'Haz clic en Fetch origin en la barra superior para actualizar el estado remoto y detectar cualquier conflicto.',
          cueLabel: 'Paso 1: Haz clic en Fetch origin',
          verifyHint: 'Se actualiza la hora del último fetch o aparecen avisos de conflicto / Pull origin.',
          shortcutMac: '⇧⌘T',
          shortcutWin: 'Ctrl+Shift+T',
        },
        {
          title: 'Revisar archivos en conflicto',
          instruction:
            'Consulta la ventana de conflictos o la barra izquierda Changes para identificar todos los archivos con icono amarillo de advertencia.',
          cueLabel: 'Paso 2: Revisa todos los archivos en conflicto',
          verifyHint: 'Tienes clara la lista completa de archivos pendientes de resolver.',
        },
        {
          title: 'Abrir en editor y resolver',
          instruction:
            'Pulsa Open in junto a un archivo en conflicto. Conserva los cambios correctos, elimina todas las líneas marcadoras de Git (current, separator e incoming) y guarda el archivo.',
          cueLabel: 'Paso 3: Abre en editor, elimina marcadores y guarda',
          verifyHint: 'GitHub Desktop deja de señalar conflictos en ese archivo.',
          shortcutMac: '⇧⌘A',
          shortcutWin: 'Ctrl+Shift+A',
        },
        {
          title: 'Confirmar preparación para commit',
          instruction:
            'Vuelve a GitHub Desktop, verifica que no quede ningún conflicto, revisa el diff final y comprueba que Continue merge (o Commit) esté habilitado abajo a la izquierda.',
          cueLabel: 'Paso 4: Confirma que puedes continuar el merge / commit',
          verifyHint: 'El botón Continue merge o Commit aparece activo y listo.',
        },
      ],
    },
    'obs-studio-mic-noise-suppression': {
      title: 'OBS Studio: supresión de ruido en micrófono',
      summary:
        'Añade y configura el filtro Noise Suppression (RNNoise o Speex) en la fuente de micrófono dentro del Audio Mixer de OBS Studio.',
      appLabel: 'OBS Studio',
      whenToUse:
        'Ideal antes de grabar o emitir en directo si quieres reducir ventiladores, tecleos o ruido ambiental en tu voz.',
      triggerExample: '«Ayúdame a quitar el ruido de fondo de mi micrófono en OBS Studio.»',
      compatibility:
        'OBS Studio 29+ en macOS, Windows o Linux (guía L0 de solo lectura).',
      prerequisites: [
        'Confirma que tu pista de micrófono (normalmente Mic/Aux) sea visible y no esté silenciada en Audio Mixer.',
        'Habla con normalidad mirando el medidor para equilibrar limpieza de ruido y claridad de voz.',
      ],
      steps: [
        {
          title: 'Abrir menú del micrófono',
          instruction:
            'En el panel inferior Audio Mixer, haz clic en el menú de tres puntos junto a tu pista Mic/Aux.',
          cueLabel: 'Paso 1: Abre el menú de Mic/Aux en Audio Mixer',
          verifyHint: 'Aparece el menú desplegable con la opción Filters.',
        },
        {
          title: 'Seleccionar Filters',
          instruction:
            'Haz clic en Filters para abrir la ventana de filtros de audio de tu micrófono.',
          cueLabel: 'Paso 2: Haz clic en Filters',
          verifyHint: 'Se abre la ventana Audio Filters.',
        },
        {
          title: 'Añadir filtro Noise Suppression',
          instruction:
            'Pulsa el botón + (Add) abajo a la izquierda, elige Noise Suppression y confirma el nombre del filtro.',
          cueLabel: 'Paso 3: Pulsa + y elige Noise Suppression',
          verifyHint: 'A la derecha aparece el desplegable Method con RNNoise y Speex.',
        },
        {
          title: 'Elegir método y cerrar',
          instruction:
            'En el desplegable Method, selecciona el algoritmo (predeterminado: RNNoise para mayor calidad de voz; alternativa: Speex para menor uso de CPU) y haz clic en Close.',
          cueLabel: 'Paso 4: Selecciona RNNoise o Speex y pulsa Close',
          verifyHint: 'El filtro Noise Suppression queda activo en la lista.',
        },
      ],
    },
    'photoshop-export-transparent-png': {
      title: 'Adobe Photoshop: exportar PNG transparente',
      summary:
        'Te guía en Adobe Photoshop para exportar el documento activo mediante Export As como PNG con transparencia alfa y la escala adecuada.',
      appLabel: 'Adobe Photoshop',
      whenToUse:
        'Úsalo para exportar logotipos, iconos o recortes sin fondo blanco listos para web o presentaciones.',
      triggerExample: '«Enséñame a exportar un PNG transparente desde Photoshop.»',
      compatibility:
        'Adobe Photoshop 2024+ (v25–v27) en macOS o Windows (guía de solo lectura L0).',
      prerequisites: [
        'Comprueba que el lienzo tenga fondo transparente (oculta o desbloquea la capa blanca Background si existe).',
      ],
      steps: [
        {
          title: 'Abrir menú Archivo',
          instruction: 'Haz clic en File (Archivo) en la esquina superior izquierda para acceder a las opciones de exportación.',
          cueLabel: 'Paso 1: Abre el menú File',
          verifyHint: 'En el menú desplegado aparece la opción Export.',
        },
        {
          title: 'Elegir Export As…',
          instruction: 'Coloca el cursor sobre Export y haz clic en Export As… (Exportar como…).',
          cueLabel: 'Paso 2: Haz clic en Export As…',
          verifyHint: 'Se abre la ventana de diálogo Export As con la vista previa.',
          shortcutMac: '⌥⇧⌘W',
          shortcutWin: 'Alt+Shift+Ctrl+W',
        },
        {
          title: 'Verificar PNG y transparencia',
          instruction:
            'En File Settings a la derecha, fija Format en PNG, marca Transparency y elige la escala deseada (predeterminada: 1x; opciones: 1x, 2x, 3x).',
          cueLabel: 'Paso 3: Activa PNG + Transparency (1x–3x)',
          verifyHint: 'La vista previa muestra el patrón de cuadrícula en las zonas transparentes.',
        },
        {
          title: 'Exportar y guardar',
          instruction:
            'Pulsa el botón azul Export abajo a la derecha y selecciona la carpeta y el nombre del archivo en el diálogo del sistema.',
          cueLabel: 'Paso 4: Pulsa Export y elige la ruta de guardado',
          verifyHint: 'Se abre la ventana de guardado del sistema operativo.',
        },
      ],
    },
    'proxmox-ve-vm-snapshot': {
      title: 'Proxmox VE: crear snapshot de VM',
      summary:
        'Te guía en la interfaz web de Proxmox VE para tomar una instantánea segura antes de cambios en tu VM y verificar TASK OK en el registro inferior.',
      appLabel: 'Proxmox VE Web UI',
      whenToUse:
        'Imprescindible antes de actualizaciones del sistema operativo o cambios de red/servicios para poder revertir rápidamente.',
      triggerExample: '«Guíame para hacer un snapshot de una VM en Proxmox VE.»',
      compatibility:
        'Proxmox VE 8/9 Web UI en cualquier navegador de escritorio en macOS, Windows o Linux (solo lectura L0).',
      prerequisites: [
        'Confirma el ID exacto de la VM y el espacio libre en el almacenamiento antes de crear el snapshot.',
      ],
      steps: [
        {
          title: 'Seleccionar la VM objetivo',
          instruction:
            'En el árbol izquierdo Server View, haz clic en la máquina virtual (qemu) que quieres respaldar con un snapshot.',
          cueLabel: 'Paso 1: Selecciona la VM en Server View',
          verifyHint: 'En la columna central aparecen Summary y Snapshots para esa VM.',
        },
        {
          title: 'Abrir la pestaña Snapshots',
          instruction: 'En la lista de navegación central de la VM, haz clic en Snapshots.',
          cueLabel: 'Paso 2: Haz clic en Snapshots',
          verifyHint: 'Arriba a la izquierda del panel principal aparece Take Snapshot.',
        },
        {
          title: 'Tomar el snapshot',
          instruction:
            'Pulsa Take Snapshot, introduce un nombre descriptivo (por ejemplo, pre-change-backup), decide si incluir RAM y confirma en Take Snapshot.',
          cueLabel: 'Paso 3: Take Snapshot (ej. pre-change-backup)',
          verifyHint: 'Se cierra el diálogo y el registro inferior inicia la tarea de instantánea.',
        },
        {
          title: 'Confirmar TASK OK',
          instruction:
            'Espera a que el panel inferior Tasks (o el visor de tareas) muestre TASK OK y confirma que tu snapshot aparece listado en el árbol.',
          cueLabel: 'Paso 4: Confirma TASK OK en el registro inferior',
          verifyHint: 'La tarea concluye con TASK OK y el nuevo snapshot figura en la lista.',
        },
      ],
    },
    'system-files-batch-rename': {
      title: 'Finder / Explorador: renombrado masivo de archivos',
      summary:
        'Te ayuda en macOS Finder o Windows File Explorer a seleccionar varios archivos, agruparlos opcionalmente en una subcarpeta y renombrarlos en lote conservando sus extensiones.',
      appLabel: 'Finder / File Explorer',
      whenToUse:
        'Ideal para organizar fotos, facturas o archivos exportados con un esquema limpio y numerado.',
      triggerExample: '«¿Cómo renombro varios archivos a la vez sin perder la extensión?»',
      compatibility:
        'macOS Finder o Windows 10/11 File Explorer (guía de solo lectura L0).',
      prerequisites: [
        'Procura mantener siempre intactas las extensiones originales (por ejemplo .png, .pdf o .mp4).',
      ],
      steps: [
        {
          title: 'Seleccionar varios archivos',
          instruction:
            'Abre la carpeta y marca solo los archivos que deseas renombrar (Cmd+Clic / Ctrl+Clic para archivos sueltos o Shift+Clic para un rango). Omite archivos del sistema.',
          cueLabel: 'Paso 1: Selecciona los archivos a renombrar',
          verifyHint: 'Se refleja la cantidad de elementos seleccionados en la ventana.',
        },
        {
          title: 'Opcional: agrupar en subcarpeta',
          instruction:
            'Para mantener el lote ordenado, haz clic derecho y elige New Folder with Selection (macOS), o crea una carpeta nueva en Windows y mueve los archivos dentro.',
          cueLabel: 'Paso 2: Agrupa en una subcarpeta (opcional)',
          verifyHint: 'Todos los archivos del lote quedan reunidos en su propia carpeta.',
        },
        {
          title: 'Abrir renombrado en lote',
          instruction:
            'En macOS Finder, haz clic derecho en la selección y elige Rename… En Windows File Explorer, pulsa F2 con los archivos seleccionados para aplicar un patrón numerado.',
          cueLabel: 'Paso 3: Rename… (Finder) o F2 (Explorador)',
          verifyHint: 'Se abre el cuadro Rename Finder Items o la edición en línea del Explorador.',
          shortcutWin: 'F2',
        },
        {
          title: 'Previsualizar y confirmar nombres',
          instruction:
            'Revisa la vista previa (mantén intactas las extensiones) y pulsa Rename o Enter para aplicar. Puedes deshacer al momento con Cmd+Z / Ctrl+Z.',
          cueLabel: 'Paso 4: Revisa la vista previa y confirma',
          verifyHint: 'Todos los archivos muestran el nuevo nombre conservando su extensión.',
        },
      ],
    },
    'vscode-go-delve-debug': {
      title: 'VS Code: depurar Go con Delve',
      summary:
        'Coloca un punto de interrupción en un archivo Go dentro de Visual Studio Code, abre Run and Debug, inicia una sesión Delve e inspecciona Variables y Call Stack.',
      appLabel: 'Visual Studio Code',
      whenToUse:
        'Cuando necesitas depurar funciones Go, goroutines o errores lógicos paso a paso directamente en el editor.',
      triggerExample: '«Guíame para depurar código Go con Delve en VS Code.»',
      compatibility:
        'Visual Studio Code con la extensión Go (Delve) en macOS, Windows o Linux.',
      prerequisites: [
        'Asegúrate de tener instalada la extensión oficial de Go en VS Code y un archivo `.go` abierto.',
      ],
      steps: [
        {
          title: 'Poner punto de interrupción',
          instruction:
            'Haz clic en el margen izquierdo (gutter) junto a una línea de código Go para colocar un punto rojo de breakpoint.',
          cueLabel: 'Paso 1: Haz clic en el margen para añadir breakpoint',
          verifyHint: 'Aparece un punto rojo junto al número de línea.',
          shortcutMac: 'F9',
          shortcutWin: 'F9',
        },
        {
          title: 'Abrir Run and Debug',
          instruction:
            'Haz clic en el icono Run and Debug (triángulo de reproducción con bicho) en la barra de actividades izquierda.',
          cueLabel: 'Paso 2: Abre la vista Run and Debug',
          verifyHint: 'Arriba en el panel lateral aparece el botón verde Start Debugging.',
          shortcutMac: '⇧⌘D',
          shortcutWin: 'Ctrl+Shift+D',
        },
        {
          title: 'Iniciar sesión Delve',
          instruction:
            'Pulsa el botón verde Start Debugging (o presiona F5) para lanzar Go con Delve y verifica que la barra de estado inferior pase a color naranja.',
          cueLabel: 'Paso 3: Pulsa Start Debugging (F5)',
          verifyHint: 'La barra inferior se torna naranja y aparecen Variables y Call Stack.',
          shortcutMac: 'F5',
          shortcutWin: 'F5',
        },
        {
          title: 'Inspeccionar variables y pila',
          instruction:
            'Usa la barra flotante de depuración (Step Over / Step Into / Continue) mientras examinas las goroutines activas, Variables y Call Stack a la izquierda.',
          cueLabel: 'Paso 4: Inspecciona Variables y Call Stack',
          verifyHint: 'Los valores locales y la pila de llamadas se muestran en el panel izquierdo.',
        },
      ],
    },
    'wordpress-permalink-ssl-check': {
      title: 'WordPress: enlaces permanentes y salud SSL',
      summary:
        'Actualiza los enlaces permanentes amigables para SEO en el panel de WordPress para corregir errores 404 y comprueba el estado HTTPS/SSL en Site Health.',
      appLabel: 'WordPress Admin',
      whenToUse:
        'Después de migrar un sitio, cambiar plugins o si tus entradas devuelven errores 404 o avisos de contenido mixto.',
      triggerExample: '«Revisa conmigo los enlaces permanentes y el SSL en WordPress.»',
      compatibility:
        'Panel de administración de WordPress 6.x en cualquier navegador de escritorio en macOS, Windows o Linux.',
      prerequisites: [
        'Inicia sesión en el panel de WordPress con permisos de administrador.',
      ],
      steps: [
        {
          title: 'Abrir menú Settings',
          instruction:
            'En la barra lateral oscura izquierda de WordPress Admin, pasa el cursor o haz clic en Settings (Ajustes).',
          cueLabel: 'Paso 1: Abre Settings en el menú izquierdo',
          verifyHint: 'Se despliega el submenú con el enlace Permalinks.',
        },
        {
          title: 'Abrir Permalinks',
          instruction: 'Haz clic en Permalinks dentro de Settings para abrir la estructura de URLs.',
          cueLabel: 'Paso 2: Haz clic en Permalinks',
          verifyHint: 'Se carga la página Permalink Settings.',
        },
        {
          title: 'Confirmar Post name y guardar',
          instruction:
            'Comprueba que Post name (`/%postname%/`) esté seleccionado y haz clic en Save Changes abajo para regenerar las reglas de reescritura.',
          cueLabel: 'Paso 3: Verifica Post name y pulsa Save Changes',
          verifyHint: 'Aparece el aviso superior “Permalink structure updated”.',
        },
        {
          title: 'Comprobar HTTPS en Site Health',
          instruction:
            'Abre Tools → Site Health (Herramientas → Salud del sitio) y confirma que el sitio use HTTPS sin advertencias de SSL ni contenido mixto.',
          cueLabel: 'Paso 4: Abre Tools → Site Health y revisa HTTPS',
          verifyHint: 'Site Health confirma HTTPS activo sin alertas críticas de certificado.',
        },
      ],
    },
  },

  fr: {
    'blender-bevel-modifier-render': {
      title: 'Blender : modificateur Bevel et rendu d’aperçu',
      summary:
        'Vous guide pas à pas dans Blender pour ajouter un modificateur Bevel au maillage sélectionné, régler les segments pour adoucir les reflets d’arêtes et lancer un rendu caméra.',
      appLabel: 'Blender',
      whenToUse:
        'Idéal pour chanfreiner proprement des arêtes vives de manière non destructive et vérifier immédiatement le résultat en rendu.',
      triggerExample: '« Montre-moi comment ajouter un modificateur Bevel et rendre dans Blender. »',
      compatibility:
        'Blender 3.6 / 4.x sous macOS, Windows ou Linux (recadrage zoom 2× pour les barres d’icônes denses).',
      prerequisites: [
        'Ouvrez votre scène dans Blender et sélectionnez le maillage cible dans le 3D Viewport.',
        'Vérifiez qu’une caméra active pointe bien vers l’objet.',
      ],
      steps: [
        {
          title: 'Ouvrir l’onglet Modifiers',
          instruction:
            'Sélectionnez votre maillage dans le 3D Viewport puis cliquez sur l’icône bleue en clé à molette (Modifiers) dans la colonne verticale Properties à droite.',
          cueLabel: 'Étape 1 : Cliquez sur la clé à molette (Modifiers)',
          verifyHint: 'Le bouton Add Modifier apparaît dans le panneau de droite.',
        },
        {
          title: 'Ajouter le modificateur Bevel',
          instruction: 'Cliquez sur Add Modifier → Generate → Bevel pour ajouter le biseau non destructif.',
          cueLabel: 'Étape 2 : Add Modifier → Generate → Bevel',
          verifyHint: 'Une carte Bevel s’ajoute dans la pile des modificateurs.',
        },
        {
          title: 'Régler les segments Bevel',
          instruction:
            'Dans la carte Bevel, réglez Segments selon vos besoins (valeur par défaut : 3 ; choix possibles : 2, 3 ou 4) et observez les arêtes adoucies dans le 3D Viewport.',
          cueLabel: 'Étape 3 : Réglez Bevel Segments sur 3 (2–4)',
          verifyHint: 'Les arêtes du modèle reflètent la lumière de façon plus douce.',
        },
        {
          title: 'Lancer le rendu d’aperçu',
          instruction:
            'Ouvrez le menu supérieur Render et cliquez sur Render Image — ou appuyez sur F12 — puis laissez la fenêtre Blender Render se stabiliser.',
          cueLabel: 'Étape 4 : Render → Render Image (F12)',
          verifyHint: 'La fenêtre Blender Render / Render Result s’ouvre et affiche l’image finale.',
          shortcutMac: 'F12',
          shortcutWin: 'F12',
        },
      ],
    },
    'cloudflare-dashboard-dns-ssl-check': {
      title: 'Tableau de bord Cloudflare : vérification DNS et SSL/TLS',
      summary:
        'Vous guide en lecture seule dans Cloudflare pour vérifier que vos enregistrements A/CNAME sont bien en mode proxy et que SSL/TLS est réglé sur Full (Strict).',
      appLabel: 'Cloudflare Dashboard (Browser)',
      whenToUse:
        'Utile pour contrôler le routage proxy (nuage orange ou gris) et le chiffrement HTTPS de bout en bout avant ou après une mise en ligne.',
      triggerExample: '« Vérifie avec moi mes DNS et le mode SSL/TLS sur Cloudflare. »',
      compatibility:
        'Cloudflare Dashboard dans Chrome, Safari, Edge, Firefox, Brave ou Arc sous macOS, Windows ou Linux (lecture seule L0).',
      prerequisites: [
        'Ouvrez la zone de votre domaine dans le tableau de bord Cloudflare sur un navigateur de bureau.',
        'Évitez d’exposer vos identifiants de compte, jetons API ou IP d’origine dans vos captures.',
      ],
      steps: [
        {
          title: 'Ouvrir DNS → Records',
          instruction:
            'Dans la barre latérale gauche de la zone Cloudflare, dépliez DNS puis cliquez sur Records pour consulter vos entrées A, AAAA et CNAME.',
          cueLabel: 'Étape 1 : Ouvrez DNS → Records',
          verifyHint: 'Le tableau DNS affiche la colonne Proxy status (Proxied / DNS only).',
        },
        {
          title: 'Vérifier le statut Proxied des A/CNAME',
          instruction:
            'Contrôlez vos entrées web A ou CNAME : le nuage orange (Proxied) fait transiter le trafic par Cloudflare, tandis que le nuage gris (DNS only) contourne le proxy.',
          cueLabel: 'Étape 2 : Vérifiez le nuage orange (Proxied) sur A/CNAME',
          verifyHint: 'Les enregistrements web reflètent le statut proxy souhaité.',
        },
        {
          title: 'Ouvrir SSL/TLS → Overview',
          instruction:
            'Cliquez sur SSL/TLS dans le menu de gauche puis sur Overview pour vérifier comment Cloudflare chiffre les échanges vers votre serveur d’origine.',
          cueLabel: 'Étape 3 : Ouvrez SSL/TLS → Overview',
          verifyHint: 'Le sélecteur de mode de chiffrement SSL/TLS s’affiche.',
        },
        {
          title: 'Confirmer le mode Full (Strict)',
          instruction:
            'Vérifiez que le mode sélectionné est Full (Strict) afin que Cloudflare valide le certificat d’origine de bout en bout (évitez Flexible avec une origine HTTPS).',
          cueLabel: 'Étape 4 : Confirmez le mode Full (Strict)',
          verifyHint: 'L’option Full (Strict) est bien active.',
        },
      ],
    },
    'davinci-resolve-subtitle-export': {
      title: 'DaVinci Resolve : export vidéo avec sous-titres',
      summary:
        'Bascule sur la page Deliver dans DaVinci Resolve, sélectionne le préréglage H.264 Master MP4, contrôle l’audio ainsi que les sous-titres et ajoute la tâche à la Render Queue.',
      appLabel: 'DaVinci Resolve',
      whenToUse:
        'Pratique pour exporter un montage en MP4 avec sous-titres incrustés ou enregistrés dans un fichier SRT/WebVTT séparé.',
      triggerExample: '« Guide-moi pour exporter une vidéo avec sous-titres dans DaVinci Resolve. »',
      compatibility:
        'DaVinci Resolve 18/19+ sous macOS, Windows ou Linux (guide en lecture seule L0 sans écriture Accessibilité).',
      prerequisites: [
        'Assurez-vous que la timeline comporte une piste Subtitle active et non coupée avant d’ouvrir Deliver.',
      ],
      steps: [
        {
          title: 'Ouvrir la page Deliver',
          instruction:
            'Cliquez sur l’icône fusée Deliver dans la barre de navigation inférieure pour ouvrir l’espace d’exportation de DaVinci Resolve.',
          cueLabel: 'Étape 1 : Passez sur la page Deliver',
          verifyHint: 'Les sections Render Settings et Add to Render Queue apparaissent à gauche.',
          shortcutMac: '⇧8',
          shortcutWin: 'Shift+8',
        },
        {
          title: 'Choisir H.264 Master MP4',
          instruction:
            'En haut à gauche dans Render Settings, sélectionnez H.264 Master puis vérifiez que Format est bien réglé sur MP4.',
          cueLabel: 'Étape 2 : Choisissez H.264 Master (MP4)',
          verifyHint: 'Le format indique MP4 avec encodage H.264.',
        },
        {
          title: 'Vérifier l’audio et les sous-titres',
          instruction:
            'Vérifiez que Export Audio est coché, descendez jusqu’à Subtitle Settings, activez Export Subtitle et choisissez Burn into video ou As a separate file.',
          cueLabel: 'Étape 3 : Activez l’export audio et sous-titres',
          verifyHint: 'Les cases Export Audio et Export Subtitle sont correctement configurées.',
        },
        {
          title: 'Ajouter à la Render Queue',
          instruction:
            'Contrôlez File Name et Location en haut de Render Settings, puis cliquez sur Add to Render Queue en bas à gauche.',
          cueLabel: 'Étape 4 : Cliquez sur Add to Render Queue',
          verifyHint: 'La tâche s’affiche prête au rendu dans la file à droite.',
        },
      ],
    },
    'docker-desktop-container-logs': {
      title: 'Docker Desktop : journaux et ports d’un conteneur',
      summary:
        'Repère dans Docker Desktop un conteneur arrêté ou défaillant, consulte ses derniers journaux stdout/stderr et contrôle les mappages de ports ainsi que les montages.',
      appLabel: 'Docker Desktop',
      whenToUse:
        'Indispensable pour diagnostiquer un conteneur passé en Exited ou Unhealthy.',
      triggerExample: '« Aide-moi à consulter les logs et les ports d’un conteneur arrêté dans Docker Desktop. »',
      compatibility:
        'Docker Desktop 4.x sous macOS, Windows ou Linux (mode L0 en lecture seule).',
      prerequisites: [
        'Ouvrez Docker Desktop afin de voir vos conteneurs locaux.',
        'Ne partagez jamais de variables d’environnement ou de lignes de log contenant clés API, jetons ou mots de passe.',
      ],
      steps: [
        {
          title: 'Ouvrir la vue Containers',
          instruction:
            'Cliquez sur Containers dans la barre latérale gauche de Docker Desktop pour afficher tous les conteneurs actifs, arrêtés ou défaillants.',
          cueLabel: 'Étape 1 : Ouvrez la liste Containers',
          verifyHint: 'Le tableau affiche les colonnes Status (Running / Exited) et Port(s).',
        },
        {
          title: 'Sélectionner le conteneur concerné',
          instruction:
            'Repérez le conteneur marqué Exited ou Unhealthy, notez sa colonne Port(s), puis cliquez sur son nom pour ouvrir les détails.',
          cueLabel: 'Étape 2 : Cliquez sur le conteneur Exited ou Unhealthy',
          verifyHint: 'La page détaillée affiche les onglets Logs, Inspect, Exec et Files.',
        },
        {
          title: 'Consulter les logs récents',
          instruction:
            'Ouvrez l’onglet Logs et descendez jusqu’aux dernières lignes pour identifier erreurs de démarrage, variables manquantes ou conflits de ports.',
          cueLabel: 'Étape 3 : Lisez les erreurs stdout/stderr dans Logs',
          verifyHint: 'Les lignes récentes du journal sont lisibles à l’écran.',
        },
        {
          title: 'Vérifier les ports mappés',
          instruction:
            'Passez à l’onglet Inspect pour contrôler les liaisons de ports hôte-conteneur, les volumes montés et le code de sortie. Gardez vos secrets privés.',
          cueLabel: 'Étape 4 : Confirmez les ports dans Inspect',
          verifyHint: 'Les sections Ports, Mounts et Network sont visibles dans Inspect.',
        },
      ],
    },
    'excel-pivot-table-summary': {
      title: 'Microsoft Excel : créer un tableau croisé dynamique',
      summary:
        'Crée dans Microsoft Excel un tableau croisé dynamique (PivotTable) sur une nouvelle feuille et associe les champs Rows et Values.',
      appLabel: 'Microsoft Excel',
      whenToUse:
        'Parfait pour regrouper, additionner et synthétiser rapidement un tableau doté d’en-têtes de colonnes.',
      triggerExample: '« Montre-moi comment créer un tableau croisé dynamique dans Excel. »',
      compatibility:
        'Microsoft Excel 365 / 2021+ sous macOS ou Windows (guide en lecture seule L0).',
      prerequisites: [
        'Votre plage de données doit disposer d’en-têtes propres sur la ligne 1, sans ligne entièrement vide au milieu.',
      ],
      steps: [
        {
          title: 'Cliquer dans le tableau de données',
          instruction:
            'Cliquez sur n’importe quelle cellule non vide de votre tableau avec en-têtes pour qu’Excel détecte automatiquement toute la plage.',
          cueLabel: 'Étape 1 : Sélectionnez une cellule de vos données',
          verifyHint: 'La cellule active se trouve bien à l’intérieur de la table.',
        },
        {
          title: 'Ouvrir l’onglet Insertion',
          instruction: 'Cliquez sur l’onglet Insert (Insertion) dans le ruban supérieur d’Excel.',
          cueLabel: 'Étape 2 : Ouvrez l’onglet Insert',
          verifyHint: 'Le bouton PivotTable apparaît à gauche du ruban.',
        },
        {
          title: 'Créer le PivotTable',
          instruction:
            'Cliquez sur PivotTable tout à gauche, confirmez l’option New Worksheet (Nouvelle feuille) puis validez avec OK.',
          cueLabel: 'Étape 3 : Cliquez sur PivotTable puis OK',
          verifyHint: 'Une nouvelle feuille s’ouvre avec le volet PivotTable Fields à droite.',
        },
        {
          title: 'Définir lignes et valeurs',
          instruction:
            'Dans le volet PivotTable Fields à droite, glissez votre colonne de catégorie vers Rows (Lignes) et votre indicateur numérique vers Values (Valeurs).',
          cueLabel: 'Étape 4 : Glissez catégorie → Rows et mesure → Values',
          verifyHint: 'Le résumé croisé dynamique se construit dans la feuille.',
        },
      ],
    },
    'figma-auto-layout-export': {
      title: 'Figma : Auto layout et exportation propre',
      summary:
        'Applique Auto layout au cadre sélectionné dans Figma et configure un export PNG ou SVG net à la bonne échelle.',
      appLabel: 'Figma',
      whenToUse:
        'Pour structurer proprement des composants flexibles et exporter des assets haute densité sans bordures coupées.',
      triggerExample: '« Guide-moi pour mettre un Auto layout dans Figma et exporter en PNG 2x. »',
      compatibility:
        'Figma Desktop ou navigateur de bureau moderne sous macOS, Windows ou Linux (lecture seule L0).',
      prerequisites: [
        'Ouvrez un fichier Figma sur lequel vous disposez des droits d’édition ou d’exportation.',
      ],
      steps: [
        {
          title: 'Sélectionner le cadre cible',
          instruction:
            'Cliquez sur le frame ou groupe de calques sur le canevas Figma (ou dans le panneau Layers à gauche) à transformer en conteneur Auto layout.',
          cueLabel: 'Étape 1 : Sélectionnez le cadre ou les calques',
          verifyHint: 'Le panneau Design à droite affiche les réglages de la sélection.',
        },
        {
          title: 'Appliquer Auto layout',
          instruction:
            'Dans la barre latérale droite Design, cliquez sur le bouton + en face d’Auto layout — ou appuyez sur Shift+A — puis ajustez marges et espacements si besoin.',
          cueLabel: 'Étape 2 : Cliquez sur + près d’Auto layout (Shift+A)',
          verifyHint: 'Les réglages Padding, Gap et Resizing deviennent visibles.',
          shortcutMac: '⇧A',
          shortcutWin: 'Shift+A',
        },
        {
          title: 'Régler l’échelle d’export',
          instruction:
            'Faites défiler tout en bas du panneau Design, cliquez sur + près d’Export, choisissez le facteur (défaut : 2x ; choix : 1x, 2x, 3x) et le format PNG ou SVG.',
          cueLabel: 'Étape 3 : Ajoutez Export (2x PNG/SVG)',
          verifyHint: 'L’échelle, le format et l’aperçu d’export apparaissent.',
        },
        {
          title: 'Exporter un asset net',
          instruction:
            'Vérifiez dans l’aperçu qu’aucune marge ni ombre n’est tronquée, puis cliquez sur Export en bas à droite pour enregistrer votre fichier.',
          cueLabel: 'Étape 4 : Cliquez sur Export pour enregistrer',
          verifyHint: 'La boîte d’enregistrement du système s’ouvre pour choisir le dossier.',
          shortcutMac: '⇧⌘E',
          shortcutWin: 'Ctrl+Shift+E',
        },
      ],
    },
    'github-desktop-resolve-merge-conflict': {
      title: 'GitHub Desktop : résoudre un conflit de fusion',
      summary:
        'Récupère l’état d’origin dans GitHub Desktop, repère les fichiers en conflit, les ouvre dans votre éditeur externe pour nettoyer les marqueurs Git et vérifie que le commit est prêt.',
      appLabel: 'GitHub Desktop',
      whenToUse:
        'Idéal lorsqu’un merge ou pull signale des conflits et que vous souhaitez contrôler chaque ligne modifiée.',
      triggerExample: '« Aide-moi à résoudre ce conflit Git dans GitHub Desktop. »',
      compatibility:
        'GitHub Desktop 3.x sous macOS, Windows ou Linux (guide L0 en lecture seule).',
      prerequisites: [
        'Ouvrez le dépôt concerné dans GitHub Desktop et vérifiez qu’un éditeur externe est configuré.',
      ],
      steps: [
        {
          title: 'Récupérer origin (Fetch origin)',
          instruction:
            'Cliquez sur Fetch origin dans la barre supérieure pour rafraîchir la branche distante et faire apparaître tout conflit.',
          cueLabel: 'Étape 1 : Cliquez sur Fetch origin',
          verifyHint: 'L’horodatage est mis à jour ou un état conflit / Pull origin s’affiche.',
          shortcutMac: '⇧⌘T',
          shortcutWin: 'Ctrl+Shift+T',
        },
        {
          title: 'Examiner les fichiers en conflit',
          instruction:
            'Consultez la fenêtre de conflit ou la barre latérale Changes à gauche pour repérer tous les fichiers munis d’une icône d’avertissement jaune.',
          cueLabel: 'Étape 2 : Vérifiez chaque fichier en conflit',
          verifyHint: 'La liste complète des fichiers à corriger est visible.',
        },
        {
          title: 'Ouvrir dans l’éditeur et résoudre',
          instruction:
            'Cliquez sur Open in à côté d’un fichier en conflit. Conservez les lignes souhaitées, supprimez tous les marqueurs Git (current, separator, incoming) puis enregistrez.',
          cueLabel: 'Étape 3 : Ouvrez, retirez les marqueurs et enregistrez',
          verifyHint: 'GitHub Desktop n’indique plus de conflit pour ce fichier.',
          shortcutMac: '⇧⌘A',
          shortcutWin: 'Ctrl+Shift+A',
        },
        {
          title: 'Vérifier la préparation au commit',
          instruction:
            'Revenez dans GitHub Desktop, vérifiez qu’il ne reste aucun conflit, relisez le diff final et assurez-vous que Continue merge (ou Commit) est actif en bas à gauche.',
          cueLabel: 'Étape 4 : Vérifiez que Continue merge / Commit est actif',
          verifyHint: 'Le bouton Continue merge ou Commit est prêt à être cliqué.',
        },
      ],
    },
    'obs-studio-mic-noise-suppression': {
      title: 'OBS Studio : suppression du bruit micro',
      summary:
        'Ajoute et règle le filtre audio Noise Suppression (RNNoise ou Speex) sur votre piste microphone dans l’Audio Mixer d’OBS Studio.',
      appLabel: 'OBS Studio',
      whenToUse:
        'Parfait avant un enregistrement ou un direct pour atténuer ventilateurs, clavier ou bruit de pièce.',
      triggerExample: '« Montre-moi comment réduire le bruit de fond de mon micro dans OBS Studio. »',
      compatibility:
        'OBS Studio 29+ sous macOS, Windows ou Linux (guide en lecture seule L0).',
      prerequisites: [
        'Vérifiez que votre piste micro active (souvent Mic/Aux) est visible et non coupée dans Audio Mixer.',
        'Parlez normalement en surveillant le vumètre pour équilibrer réduction de bruit et clarté de voix.',
      ],
      steps: [
        {
          title: 'Ouvrir le menu du micro',
          instruction:
            'Dans le dock Audio Mixer en bas, cliquez sur l’icône à trois points à côté de la piste Mic/Aux.',
          cueLabel: 'Étape 1 : Ouvrez le menu Mic/Aux dans Audio Mixer',
          verifyHint: 'Le menu contextuel affiche l’option Filters.',
        },
        {
          title: 'Sélectionner Filters',
          instruction:
            'Cliquez sur Filters pour ouvrir la fenêtre des filtres audio de votre microphone.',
          cueLabel: 'Étape 2 : Cliquez sur Filters',
          verifyHint: 'La boîte de dialogue Audio Filters s’ouvre.',
        },
        {
          title: 'Ajouter Noise Suppression',
          instruction:
            'Cliquez sur le bouton + (Add) en bas à gauche de la fenêtre Filters, choisissez Noise Suppression puis validez son nom.',
          cueLabel: 'Étape 3 : Cliquez sur + et choisissez Noise Suppression',
          verifyHint: 'Le menu déroulant Method (RNNoise / Speex) apparaît à droite.',
        },
        {
          title: 'Choisir la méthode et fermer',
          instruction:
            'Dans le menu Method à droite, sélectionnez la méthode voulue (défaut : RNNoise pour une meilleure isolation vocale ; alternative : Speex pour moins de charge CPU), puis cliquez sur Close.',
          cueLabel: 'Étape 4 : Choisissez RNNoise ou Speex puis Close',
          verifyHint: 'Le filtre Noise Suppression est actif dans la liste.',
        },
      ],
    },
    'photoshop-export-transparent-png': {
      title: 'Adobe Photoshop : exporter un PNG transparent',
      summary:
        'Exporte le document Photoshop actif en PNG transparent via Export As, en vérifiant format, transparence alpha et échelle avant l’enregistrement.',
      appLabel: 'Adobe Photoshop',
      whenToUse:
        'Idéal pour sauvegarder logos, icônes ou détourages sans fond blanc pour le web ou une présentation.',
      triggerExample: '« Guide-moi pour exporter un PNG transparent depuis Photoshop. »',
      compatibility:
        'Adobe Photoshop 2024+ (v25–v27) sous macOS ou Windows (guide en lecture seule L0).',
      prerequisites: [
        'Vérifiez que votre zone de travail possède un fond transparent (masquez ou déverrouillez le calque blanc Background si présent).',
      ],
      steps: [
        {
          title: 'Ouvrir le menu File',
          instruction: 'Cliquez sur File (Fichier) en haut à gauche pour accéder aux options d’exportation.',
          cueLabel: 'Étape 1 : Ouvrez le menu File',
          verifyHint: 'L’entrée Export apparaît dans le menu déroulant.',
        },
        {
          title: 'Choisir Export As…',
          instruction: 'Survolez Export puis cliquez sur Export As… (Exporter sous…).',
          cueLabel: 'Étape 2 : Cliquez sur Export As…',
          verifyHint: 'La boîte de dialogue Export As s’ouvre avec l’aperçu.',
          shortcutMac: '⌥⇧⌘W',
          shortcutWin: 'Alt+Shift+Ctrl+W',
        },
        {
          title: 'Vérifier PNG et transparence',
          instruction:
            'Dans File Settings à droite, réglez Format sur PNG, cochez Transparency puis choisissez l’échelle (défaut : 1x ; choix : 1x, 2x, 3x).',
          cueLabel: 'Étape 3 : Activez PNG + Transparency (1x–3x)',
          verifyHint: 'Un damier apparaît dans l’aperçu pour les zones transparentes.',
        },
        {
          title: 'Exporter et enregistrer',
          instruction:
            'Cliquez sur le bouton bleu Export en bas à droite puis choisissez le dossier et le nom de fichier dans la fenêtre système.',
          cueLabel: 'Étape 4 : Cliquez sur Export et choisissez la destination',
          verifyHint: 'La fenêtre d’enregistrement du système s’ouvre.',
        },
      ],
    },
    'proxmox-ve-vm-snapshot': {
      title: 'Proxmox VE : créer un snapshot de VM',
      summary:
        'Vous guide dans l’interface web de Proxmox VE pour prendre un snapshot avant changement et vérifier la mention TASK OK dans le journal.',
      appLabel: 'Proxmox VE Web UI',
      whenToUse:
        'Indispensable avant une mise à jour système ou une modification sensible afin de revenir rapidement en arrière.',
      triggerExample: '« Guide-moi pour créer un snapshot d’une VM dans Proxmox VE. »',
      compatibility:
        'Proxmox VE 8/9 Web UI dans tout navigateur de bureau sous macOS, Windows ou Linux (lecture seule L0).',
      prerequisites: [
        'Vérifiez l’identifiant exact de la VM ainsi que l’espace libre sur le stockage cible avant de lancer le snapshot.',
      ],
      steps: [
        {
          title: 'Sélectionner la VM cible',
          instruction:
            'Dans l’arborescence Server View à gauche, cliquez sur la machine virtuelle (qemu) à sauvegarder par snapshot.',
          cueLabel: 'Étape 1 : Sélectionnez la VM dans Server View',
          verifyHint: 'La colonne centrale affiche Summary et Snapshots pour cette VM.',
        },
        {
          title: 'Ouvrir l’onglet Snapshots',
          instruction: 'Dans la liste de navigation centrale de la VM, cliquez sur Snapshots.',
          cueLabel: 'Étape 2 : Cliquez sur Snapshots',
          verifyHint: 'Le bouton Take Snapshot devient visible en haut du panneau principal.',
        },
        {
          title: 'Lancer Take Snapshot',
          instruction:
            'Cliquez sur Take Snapshot, saisissez un nom clair (par ex. pre-change-backup), choisissez d’inclure ou non la RAM puis confirmez.',
          cueLabel: 'Étape 3 : Take Snapshot (ex. pre-change-backup)',
          verifyHint: 'La fenêtre se ferme et la tâche apparaît en bas dans Tasks.',
        },
        {
          title: 'Confirmer TASK OK',
          instruction:
            'Patientez jusqu’à l’affichage de TASK OK dans le volet inférieur Tasks (ou le Task Viewer) puis vérifiez la présence du snapshot dans l’arbre.',
          cueLabel: 'Étape 4 : Confirmez TASK OK dans le journal inférieur',
          verifyHint: 'Le statut affiche TASK OK et la nouvelle entrée apparaît dans la liste.',
        },
      ],
    },
    'system-files-batch-rename': {
      title: 'Finder / Explorateur : renommer des fichiers par lot',
      summary:
        'Vous aide dans macOS Finder ou Windows File Explorer à sélectionner plusieurs fichiers, les regrouper éventuellement dans un sous-dossier et les renommer sans perdre leurs extensions.',
      appLabel: 'Finder / File Explorer',
      whenToUse:
        'Très pratique pour numéroter proprement des photos, justificatifs ou exports par lot.',
      triggerExample: '« Comment renommer plusieurs fichiers d’un coup sans casser les extensions ? »',
      compatibility:
        'macOS Finder ou Windows 10/11 File Explorer (guide en lecture seule L0).',
      prerequisites: [
        'Conservez toujours les extensions d’origine intactes (par ex. .png, .pdf, .mp4).',
      ],
      steps: [
        {
          title: 'Sélectionner plusieurs fichiers',
          instruction:
            'Ouvrez le dossier et sélectionnez uniquement les fichiers à renommer (Cmd+Clic / Ctrl+Clic ou Shift+Clic pour une plage). Ignorez les fichiers système.',
          cueLabel: 'Étape 1 : Sélectionnez les fichiers cibles',
          verifyHint: 'Le nombre d’éléments sélectionnés s’affiche dans la fenêtre.',
        },
        {
          title: 'Optionnel : regrouper dans un sous-dossier',
          instruction:
            'Pour garder le lot propre, faites un clic droit et choisissez New Folder with Selection (macOS), ou créez un nouveau dossier sous Windows pour y déplacer les fichiers.',
          cueLabel: 'Étape 2 : Regroupez dans un sous-dossier (optionnel)',
          verifyHint: 'Les fichiers du lot sont isolés dans un dossier dédié.',
        },
        {
          title: 'Ouvrir le renommage par lot',
          instruction:
            'Dans macOS Finder, faites clic droit sur la sélection puis Rename… Dans Windows File Explorer, appuyez sur F2 sur la sélection pour appliquer un modèle numéroté.',
          cueLabel: 'Étape 3 : Rename… (Finder) ou F2 (Explorateur)',
          verifyHint: 'La boîte Rename Finder Items ou la saisie en ligne de l’Explorateur s’ouvre.',
          shortcutWin: 'F2',
        },
        {
          title: 'Prévisualiser et valider',
          instruction:
            'Vérifiez l’aperçu des noms (extensions inchangées) puis validez avec Rename ou Entrée. En cas d’erreur, utilisez immédiatement Cmd+Z / Ctrl+Z.',
          cueLabel: 'Étape 4 : Vérifiez l’aperçu et appliquez',
          verifyHint: 'Tous les fichiers adoptent le nouveau schéma avec leurs extensions intactes.',
        },
      ],
    },
    'vscode-go-delve-debug': {
      title: 'VS Code : déboguer Go avec Delve',
      summary:
        'Place un point d’arrêt dans un fichier Go sous Visual Studio Code, ouvre Run and Debug, démarre une session Delve et inspecte Variables et Call Stack.',
      appLabel: 'Visual Studio Code',
      whenToUse:
        'Idéal pour suivre pas à pas l’exécution Go, les goroutines actives et la valeur des variables.',
      triggerExample: '« Guide-moi pour déboguer du code Go avec Delve dans VS Code. »',
      compatibility:
        'Visual Studio Code avec l’extension Go (Delve) sous macOS, Windows ou Linux.',
      prerequisites: [
        'Installez l’extension officielle Go dans VS Code et ouvrez un fichier `.go`.',
      ],
      steps: [
        {
          title: 'Placer un point d’arrêt',
          instruction:
            'Cliquez dans la marge gauche (gutter) en face d’une instruction Go pour placer un point rouge (breakpoint).',
          cueLabel: 'Étape 1 : Cliquez dans la marge pour un breakpoint',
          verifyHint: 'Un point rouge apparaît à gauche du numéro de ligne.',
          shortcutMac: 'F9',
          shortcutWin: 'F9',
        },
        {
          title: 'Ouvrir Run and Debug',
          instruction:
            'Cliquez sur l’icône Run and Debug (lecture + insecte) dans la barre d’activités à gauche.',
          cueLabel: 'Étape 2 : Ouvrez le volet Run and Debug',
          verifyHint: 'Le bouton vert Start Debugging s’affiche en haut du panneau latéral.',
          shortcutMac: '⇧⌘D',
          shortcutWin: 'Ctrl+Shift+D',
        },
        {
          title: 'Démarrer la session Delve',
          instruction:
            'Cliquez sur le triangle vert Start Debugging (ou appuyez sur F5) pour lancer Go via Delve et vérifiez que la barre d’état inférieure passe en orange.',
          cueLabel: 'Étape 3 : Cliquez sur Start Debugging (F5)',
          verifyHint: 'La barre d’état devient orange et Variables / Call Stack s’affichent.',
          shortcutMac: 'F5',
          shortcutWin: 'F5',
        },
        {
          title: 'Inspecter Variables et Call Stack',
          instruction:
            'Utilisez la barre flottante (Step Over / Step Into / Continue) tout en inspectant les goroutines, Variables et Call Stack à gauche.',
          cueLabel: 'Étape 4 : Inspectez Variables et Call Stack',
          verifyHint: 'Les valeurs locales et la pile d’appels sont visibles au point d’arrêt.',
        },
      ],
    },
    'wordpress-permalink-ssl-check': {
      title: 'WordPress : permaliens et contrôle HTTPS/SSL',
      summary:
        'Régénère les permaliens SEO dans l’admin WordPress pour corriger les erreurs 404 puis contrôle l’état HTTPS/SSL dans Site Health.',
      appLabel: 'WordPress Admin',
      whenToUse:
        'Utile après une migration ou un changement d’extension lorsque des pages renvoient une erreur 404 ou pour vérifier l’absence d’alerte SSL.',
      triggerExample: '« Vérifie mes permaliens WordPress et mon HTTPS dans Santé du site. »',
      compatibility:
        'Tableau de bord WordPress 6.x dans tout navigateur de bureau sous macOS, Windows ou Linux.',
      prerequisites: [
        'Connectez-vous à l’administration WordPress avec un compte administrateur.',
      ],
      steps: [
        {
          title: 'Ouvrir le menu Settings',
          instruction:
            'Dans la barre latérale sombre à gauche de WordPress Admin, survolez ou cliquez sur Settings (Réglages).',
          cueLabel: 'Étape 1 : Ouvrez Settings dans le menu latéral',
          verifyHint: 'Le lien Permalinks apparaît dans le sous-menu.',
        },
        {
          title: 'Ouvrir Permalinks',
          instruction: 'Cliquez sur Permalinks sous Settings pour accéder aux structures d’URL.',
          cueLabel: 'Étape 2 : Cliquez sur Permalinks',
          verifyHint: 'La page Permalink Settings s’ouvre.',
        },
        {
          title: 'Confirmer Post name et enregistrer',
          instruction:
            'Vérifiez que Post name (`/%postname%/`) est sélectionné puis cliquez sur Save Changes en bas pour réinitialiser les règles de réécriture.',
          cueLabel: 'Étape 3 : Vérifiez Post name puis cliquez Save Changes',
          verifyHint: 'Le bandeau supérieur indique « Permalink structure updated ».',
        },
        {
          title: 'Vérifier HTTPS dans Site Health',
          instruction:
            'Ouvrez Tools → Site Health (Outils → Santé du site) et vérifiez que le site utilise HTTPS sans avertissement SSL ni contenu mixte.',
          cueLabel: 'Étape 4 : Ouvrez Tools → Site Health et vérifiez HTTPS',
          verifyHint: 'Site Health confirme un HTTPS actif sans alerte SSL critique.',
        },
      ],
    },
  },
};
