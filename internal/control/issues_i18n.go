package control

import (
	"strings"
	"time"
)

// Supplemental 8-language informational IssueCode constants emitted when PTT is invoked
// in text-only modes (kept outside the 20 canonical M1 IssueCodes in AllIssueCodes).
const (
	IssueOfflineSandboxTextOnly IssueCode = "offline_sandbox_text_only"
	IssueCustomHTTPTextOnly     IssueCode = "custom_http_text_only"
)

// NewLocalizedIssue constructs a structured Issue for supplemental 8-language codes
// (or delegates to NewIssue for canonical IssueCodes).
func NewLocalizedIssue(code IssueCode, occurredAt time.Time) Issue {
	if occurredAt.IsZero() {
		occurredAt = time.Now()
	}
	switch code {
	case IssueOfflineSandboxTextOnly:
		return Issue{
			Code:       IssueOfflineSandboxTextOnly,
			Severity:   IssueSeverityInfo,
			TitleZH:    "离线沙盒仅支持文字练习",
			TitleEN:    "Offline sandbox uses text prompts only",
			SummaryZH:  "当前处于零权限离线练习模式，请使用「输入」发送练习问题，或先在设置配置提供方后点击「开始教学」使用语音。",
			SummaryEN:  "You are in the zero-permission offline sandbox. Use Type to test prompts, or configure a provider and click Start Live for voice.",
			Actions:    []IssueAction{makeAction(ActionOpenSettings, true), makeAction(ActionDismiss, false)},
			OccurredAt: occurredAt.UTC(),
		}
	case IssueCustomHTTPTextOnly:
		return Issue{
			Code:       IssueCustomHTTPTextOnly,
			Severity:   IssueSeverityInfo,
			TitleZH:    "自定义 HTTP 模型仅支持文字与截图输入",
			TitleEN:    "Custom HTTP models use text + screenshot input only",
			SummaryZH:  "当前自定义模型不支持原始语音流，请点击「输入」发送文字问题，或在设置中切换通义千问 / Gemini Live / OpenAI Realtime 以启用语音。",
			SummaryEN:  "Custom OpenAI/Anthropic HTTP endpoints do not accept raw PCM audio. Click Type to send text questions, or switch to Qwen / Gemini Live / OpenAI Realtime for voice.",
			Actions:    []IssueAction{makeAction(ActionSwitchProvider, true), makeAction(ActionDismiss, false)},
			OccurredAt: occurredAt.UTC(),
		}
	default:
		iss := NewIssue(code)
		iss.OccurredAt = occurredAt
		return iss
	}
}

type localizedIssueCopy struct {
	Title   string
	Summary string
}

func normalizeIssueLang(lang string) string {
	s := strings.ToLower(strings.TrimSpace(strings.ReplaceAll(lang, "_", "-")))
	switch {
	case s == "" || s == "zh" || s == "zh-cn" || strings.HasPrefix(s, "zh-hans"):
		return "zh"
	case s == "zh-tw" || s == "zh-hk" || s == "zh-mo" || strings.HasPrefix(s, "zh-hant"):
		return "zh-TW"
	case s == "ja" || strings.HasPrefix(s, "ja-"):
		return "ja"
	case s == "de" || strings.HasPrefix(s, "de-"):
		return "de"
	case s == "ko" || strings.HasPrefix(s, "ko-"):
		return "ko"
	case s == "es" || strings.HasPrefix(s, "es-"):
		return "es"
	case s == "fr" || strings.HasPrefix(s, "fr-"):
		return "fr"
	default:
		return "en"
	}
}

var localizedActionLabels = map[string]map[IssueActionKind]string{
	"zh-TW": {
		ActionOpenScreenSettings: "開啟螢幕錄製設定",
		ActionOpenMicSettings:    "開啟麥克風設定",
		ActionRecheckPermissions: "重新檢查權限",
		ActionRestartAfterTCC:    "重新啟動以套用",
		ActionContinueTextOnly:   "先打字",
		ActionOpenSettings:       "開啟設定",
		ActionRetrySession:       "再試一次",
		ActionSwitchProvider:     "換一個 AI",
		ActionTryOfflineSandbox:  "先離線練習",
		ActionResumeWhenSafe:     "繼續",
		ActionEndSession:         "結束工作階段",
		ActionDismiss:            "知道了",
	},
	"ja": {
		ActionOpenScreenSettings: "画面収録の設定を開く",
		ActionOpenMicSettings:    "マイクの設定を開く",
		ActionRecheckPermissions: "権限を再確認",
		ActionRestartAfterTCC:    "再起動して適用",
		ActionContinueTextOnly:   "入力で続ける",
		ActionOpenSettings:       "設定を開く",
		ActionRetrySession:       "もう一度試す",
		ActionSwitchProvider:     "別の AI を使う",
		ActionTryOfflineSandbox:  "オフライン練習",
		ActionResumeWhenSafe:     "再開",
		ActionEndSession:         "セッション終了",
		ActionDismiss:            "閉じる",
	},
	"de": {
		ActionOpenScreenSettings: "Bildschirmaufnahme öffnen",
		ActionOpenMicSettings:    "Mikrofoneinstellungen öffnen",
		ActionRecheckPermissions: "Rechte prüfen",
		ActionRestartAfterTCC:    "Neu starten",
		ActionContinueTextOnly:   "Lieber tippen",
		ActionOpenSettings:       "Einstellungen",
		ActionRetrySession:       "Erneut versuchen",
		ActionSwitchProvider:     "Andere KI",
		ActionTryOfflineSandbox:  "Offline üben",
		ActionResumeWhenSafe:     "Fortsetzen",
		ActionEndSession:         "Sitzung beenden",
		ActionDismiss:            "Schließen",
	},
	"ko": {
		ActionOpenScreenSettings: "화면 기록 설정 열기",
		ActionOpenMicSettings:    "마이크 설정 열기",
		ActionRecheckPermissions: "권한 다시 확인",
		ActionRestartAfterTCC:    "재시작하여 적용",
		ActionContinueTextOnly:   "입력으로 계속",
		ActionOpenSettings:       "설정 열기",
		ActionRetrySession:       "다시 시도",
		ActionSwitchProvider:     "다른 AI 사용",
		ActionTryOfflineSandbox:  "오프라인 연습",
		ActionResumeWhenSafe:     "계속",
		ActionEndSession:         "세션 종료",
		ActionDismiss:            "확인",
	},
	"es": {
		ActionOpenScreenSettings: "Abrir Grabación de Pantalla",
		ActionOpenMicSettings:    "Abrir Micrófono",
		ActionRecheckPermissions: "Verificar Permisos",
		ActionRestartAfterTCC:    "Reiniciar para Aplicar",
		ActionContinueTextOnly:   "Escribir",
		ActionOpenSettings:       "Abrir Ajustes",
		ActionRetrySession:       "Reintentar",
		ActionSwitchProvider:     "Usar otra IA",
		ActionTryOfflineSandbox:  "Practicar sin red",
		ActionResumeWhenSafe:     "Reanudar",
		ActionEndSession:         "Finalizar Sesión",
		ActionDismiss:            "Entendido",
	},
	"fr": {
		ActionOpenScreenSettings: "Ouvrir Enregistrement d'écran",
		ActionOpenMicSettings:    "Ouvrir Microphone",
		ActionRecheckPermissions: "Vérifier les accès",
		ActionRestartAfterTCC:    "Redémarrer",
		ActionContinueTextOnly:   "Écrire",
		ActionOpenSettings:       "Ouvrir Réglages",
		ActionRetrySession:       "Réessayer",
		ActionSwitchProvider:     "Changer d'IA",
		ActionTryOfflineSandbox:  "Essai hors ligne",
		ActionResumeWhenSafe:     "Reprendre",
		ActionEndSession:         "Arrêter la session",
		ActionDismiss:            "Fermer",
	},
}

var localizedIssueTexts = map[string]map[IssueCode]localizedIssueCopy{
	"zh-TW": {
		IssueScreenPermissionRequired:      {"小潛看不到螢幕", "在系統設定裡開啟「螢幕錄製」權限，再點重新檢查。也可以先離線練習。"},
		IssueScreenPermissionRestartNeeded: {"重新啟動才會生效", "macOS 開啟螢幕錄製後要重新啟動應用程式。重啟後會回到剛才這一步。"},
		IssueMicPermissionDenied:           {"聽不到你說話", "麥克風沒有授權或裝置無法使用。打字照常能用；要用語音，請到系統設定開啟。"},
		IssueAPIKeyMissing:                 {"還沒有連接 AI", "到設定裡填一個 API 金鑰（只存在本機系統鑰匙圈），或先離線練習。"},
		IssueAPIKeyRejected:                {"AI 不接受這個金鑰", "金鑰可能填錯、過期或沒有權限。到設定裡重新貼一次，或換一個 AI。"},
		IssueWorkspaceIDRequired:           {"Workspace ID 格式不對", "填專屬空間的 ID（只含字母、數字和連字號），或留空使用預設位址。"},
		IssueSecretStoreUnavailable:        {"打不開系統鑰匙圈", "暫時無法讀寫金鑰，也不會改存成明文檔案。解鎖後再試，或先離線練習。"},
		IssueNoAuthorizedDisplay:           {"還沒選要看哪個螢幕", "沒有可用的授權螢幕（可能剛拔掉顯示器），已停止共享。到設定裡重新勾選。"},
		IssueSensitiveWindowPaused:         {"遇到敏感畫面，已暫停", "可能有密碼、登入或付款資訊，擷取和錄音都停了。回到一般視窗後點繼續。"},
		IssueSelfPollutionDetected:         {"為了安全，已停止傳送畫面", "Dive Makeup 自己的視窗可能被擷取進畫面。請結束這次對話，再重新開始。"},
		IssueExclusionDegraded:             {"有些視窗無法排除在擷取外", "系統無法保證把 Dive Makeup 的所有視窗排除在擷取之外。別在這些視窗裡放私密內容。"},
		IssueNetworkDisconnected:           {"和 AI 的連線中斷了", "連線中斷，或這一步沒能完成。檢查網路後再試一次。"},
		IssueBudgetSoftWarning:             {"這次花費到提醒值了", "可以繼續使用，也可以在設定裡調整預算，或結束這次對話。"},
		IssueBudgetHardLimitReached:        {"到上限了，已停止", "到了你設的費用或時長上限，對話已自動停止。調高上限後可以重新開始。"},
		IssueHotkeyUnavailable:             {"快速鍵被佔用了", "可能是別的應用程式佔用了語音或緊急停止快速鍵。懸浮條和系統匣選單照常能用。"},
		IssueTogglePTTTimeout:              {"錄音太久，已取消", "超過單次錄音上限，這段沒有提交給 AI 處理。需要的話再說一次。"},
		IssueReauthorizationRequired:       {"設定變了，舊對話已結束", "AI、螢幕、麥克風或隱私設定改過了。確認沒問題後重新開始。"},
		IssueSessionNotStarted:             {"還沒開始對話", "先開始對話再說話；如果開始不了，到設定裡看看 AI 有沒有設好。"},
		IssueCaptureBackendUnavailable:     {"目前桌面環境暫無法擷取螢幕", "目前桌面工作階段無法啟動原生螢幕擷取（Linux Wayland 請確認已安裝 xdg-desktop-portal 與 PipeWire；X11 請確認 DISPLAY 正常）。您也可在設定中將螢幕共享設為「關閉」，以純語音/文字模式繼續使用。"},
		IssueCaptureTransientBusy:          {"畫面正在變化", "擷取時視窗剛好在切換，這次沒有使用。等畫面停下來再試。"},
		IssueOfflineSandboxTextOnly:        {"離線沙盒僅支援文字練習", "目前處於零權限離線練習模式，請使用「輸入」傳送練習問題，或先在設定配置提供方後點擊「開始教學」使用語音。"},
		IssueCustomHTTPTextOnly:            {"自訂 HTTP 模型僅支援文字與截圖輸入", "目前自訂模型不支援原始語音串流，請點擊「輸入」傳送文字問題，或在設定中切換即時語音提供方。"},
	},
	"ja": {
		IssueScreenPermissionRequired:      {"画面が見えません", "システム設定で「画面収録」を許可してから再確認してください。先にオフライン練習もできます。"},
		IssueScreenPermissionRestartNeeded: {"再起動すると有効になります", "macOS の画面収録は再起動後に反映されます。再起動後はこの手順に戻ります。"},
		IssueMicPermissionDenied:           {"声が聞こえません", "マイクが未許可か使用できません。入力はそのまま使えます。音声はシステム設定で許可してください。"},
		IssueAPIKeyMissing:                 {"AI が未接続です", "設定で API キーを登録してください（OS のキーチェーンにのみ保存）。オフライン練習もできます。"},
		IssueAPIKeyRejected:                {"このキーは拒否されました", "入力ミス・期限切れ・権限不足の可能性があります。設定で貼り直すか、別の AI を使ってください。"},
		IssueWorkspaceIDRequired:           {"Workspace ID を確認してください", "専用ワークスペースの ID（英数字とハイフン）を入力するか、空欄で既定値を使います。"},
		IssueSecretStoreUnavailable:        {"キーチェーンを開けません", "キーは平文ファイルに保存しません。ロックを解除して再試行するか、オフライン練習をどうぞ。"},
		IssueNoAuthorizedDisplay:           {"共有する画面がありません", "許可した画面が見つかりません（取り外した可能性）。共有は停止しました。設定で選び直してください。"},
		IssueSensitiveWindowPaused:         {"機密画面のため一時停止", "パスワードや支払い情報の可能性があるため、画面と音声の取得を止めました。別の画面で再開してください。"},
		IssueSelfPollutionDetected:         {"安全のため画面送信を停止", "このアプリ自身のウィンドウが写り込んだ可能性があります。セッションを終了してやり直してください。"},
		IssueExclusionDegraded:             {"一部の画面は除外できません", "このアプリの画面をすべて取り込みから除外できるとは限りません。非公開の内容は置かないでください。"},
		IssueNetworkDisconnected:           {"AI との接続が切れました", "接続が切れたか、処理が完了しませんでした。ネットワークを確認して再試行してください。"},
		IssueBudgetSoftWarning:             {"費用が通知額に達しました", "このまま続けるか、設定で予算を調整するか、セッションを終了できます。"},
		IssueBudgetHardLimitReached:        {"上限に達したため停止しました", "設定した費用または時間の上限です。上限を上げると再開できます。"},
		IssueHotkeyUnavailable:             {"ショートカットが使われています", "音声か緊急停止のキーを別のアプリが使用中かもしれません。バーとメニューは使えます。"},
		IssueTogglePTTTimeout:              {"録音が長すぎたため中止", "録音の上限を超えたため、AI への依頼は行っていません。必要ならもう一度話してください。"},
		IssueReauthorizationRequired:       {"設定変更で終了しました", "AI・画面・マイク・プライバシー設定が変わりました。新しいセッションを始めてください。"},
		IssueSessionNotStarted:             {"まだ会話が始まっていません", "話す前にセッションを開始してください。始まらない場合は設定で AI を確認してください。"},
		IssueCaptureBackendUnavailable:     {"このデスクトップ環境では画面キャプチャを利用できません", "この環境ではネイティブ画面キャプチャを開始できません（Linux Wayland は xdg-desktop-portal と PipeWire、X11 は DISPLAY を確認してください）。設定で画面共有を「オフ」にすると音声/テキストのみで利用できます。"},
		IssueCaptureTransientBusy:          {"画面が切り替わっていました", "取得中にウィンドウが動いたため使いませんでした。落ち着いたら再試行してください。"},
		IssueOfflineSandboxTextOnly:        {"オフラインサンドボックスはテキスト入力のみ対応", "ゼロ権限の練習モードです。「質問」からテキストを入力するか、設定でモデルを構成して音声をご利用ください。"},
		IssueCustomHTTPTextOnly:            {"カスタム HTTP モデルはテキストと画面のみ対応", "このエンドポイントは生の音声ストリームに未対応です。「質問」からテキストを送信するか、リアルタイム音声モデルに切り替えてください。"},
	},
	"de": {
		IssueScreenPermissionRequired:      {"Bildschirm nicht sichtbar", "Bildschirmaufnahme in den Systemeinstellungen erlauben, dann erneut prüfen. Oder offline üben."},
		IssueScreenPermissionRestartNeeded: {"Neustart erforderlich", "macOS übernimmt die Bildschirmaufnahme erst nach einem Neustart. Danach geht es hier weiter."},
		IssueMicPermissionDenied:           {"Du bist nicht zu hören", "Mikrofon gesperrt oder nicht verfügbar. Tippen geht weiter; für Sprache in den Systemeinstellungen erlauben."},
		IssueAPIKeyMissing:                 {"Noch keine KI verbunden", "API-Schlüssel in den Einstellungen eintragen (nur im OS-Schlüsselbund) oder offline üben."},
		IssueAPIKeyRejected:                {"Die KI lehnt den Schlüssel ab", "Vertippt, abgelaufen oder ohne Zugriff? In den Einstellungen neu einfügen oder andere KI wählen."},
		IssueWorkspaceIDRequired:           {"Workspace-ID prüfen", "ID des eigenen Workspace eingeben (Buchstaben, Ziffern, Bindestriche) oder leer lassen."},
		IssueSecretStoreUnavailable:        {"Schlüsselbund nicht erreichbar", "Schlüssel werden nie als Klartext gespeichert. Entsperren und erneut versuchen oder offline üben."},
		IssueNoAuthorizedDisplay:           {"Kein Bildschirm ausgewählt", "Kein freigegebener Bildschirm verfügbar (abgesteckt?). Freigabe gestoppt; in den Einstellungen wählen."},
		IssueSensitiveWindowPaused:         {"Pausiert: sensibler Bildschirm", "Passwörter oder Zahlung möglich – Aufnahme und Mikro sind aus. Fenster wechseln, dann fortsetzen."},
		IssueSelfPollutionDetected:         {"Bildübertragung gestoppt", "Eigene Fenster wurden möglicherweise miterfasst. Sitzung beenden und neu starten."},
		IssueExclusionDegraded:             {"Nicht alle Fenster ausgeschlossen", "Das System kann nicht alle Fenster der App von der Aufnahme ausschließen. Nichts Privates darin zeigen."},
		IssueNetworkDisconnected:           {"Verbindung zur KI verloren", "Verbindung abgebrochen oder Schritt nicht beendet. Netzwerk prüfen und erneut versuchen."},
		IssueBudgetSoftWarning:             {"Kostenhinweis erreicht", "Weiterarbeiten, Budget in den Einstellungen anpassen oder Sitzung beenden."},
		IssueBudgetHardLimitReached:        {"Limit erreicht, gestoppt", "Dein Kosten- oder Zeitlimit ist erreicht. In den Einstellungen erhöhen und neu starten."},
		IssueHotkeyUnavailable:             {"Kurzbefehl belegt", "Eine andere App nutzt evtl. Sprach- oder Not-Aus-Taste. Leiste und Menü funktionieren weiter."},
		IssueTogglePTTTimeout:              {"Aufnahme zu lang, verworfen", "Das Aufnahmelimit wurde überschritten; es ging keine Anfrage an die KI. Bei Bedarf wiederholen."},
		IssueReauthorizationRequired:       {"Einstellungen geändert", "KI, Bildschirm, Mikrofon oder Datenschutz wurden geändert. Neue Sitzung starten."},
		IssueSessionNotStarted:             {"Noch keine Sitzung aktiv", "Vor dem Sprechen eine Sitzung starten. Klappt das nicht, die KI in den Einstellungen prüfen."},
		IssueCaptureBackendUnavailable:     {"Bildschirmaufnahme auf diesem Desktop nicht verfügbar", "Die native Bildschirmaufnahme ist in dieser Umgebung nicht verfügbar (Linux Wayland: xdg-desktop-portal & PipeWire prüfen; X11: DISPLAY prüfen). In den Einstellungen können Sie die Bildschirmfreigabe deaktivieren, um nur per Sprache/Text fortzufahren."},
		IssueCaptureTransientBusy:          {"Bildschirm hat sich geändert", "Während der Aufnahme bewegte sich ein Fenster; nichts wurde genutzt. Gleich erneut versuchen."},
		IssueOfflineSandboxTextOnly:        {"Offline-Sandbox unterstützt nur Texteingabe", "Sie befinden sich im schreibgeschützten Übungsmodus. Nutzen Sie Textfragen oder richten Sie einen Anbieter für Sprache ein."},
		IssueCustomHTTPTextOnly:            {"Eigene HTTP-Modelle nutzen nur Text + Screenshot", "Dieser Endpunkt akzeptiert kein rohes Audiosignal. Senden Sie Textfragen oder wechseln Sie zu einem Echtzeit-Sprachanbieter."},
	},
	"ko": {
		IssueScreenPermissionRequired:      {"화면을 볼 수 없어요", "시스템 설정에서 화면 기록을 허용한 뒤 다시 확인하세요. 먼저 오프라인으로 연습해도 됩니다."},
		IssueScreenPermissionRestartNeeded: {"재시작해야 적용됩니다", "macOS는 화면 기록 권한을 재시작 후 적용합니다. 다시 켜면 이 단계로 돌아옵니다."},
		IssueMicPermissionDenied:           {"목소리가 들리지 않아요", "마이크 권한이 없거나 장치를 쓸 수 없습니다. 입력은 그대로 되고, 음성은 시스템 설정에서 허용하세요."},
		IssueAPIKeyMissing:                 {"아직 AI가 연결되지 않았어요", "설정에서 API 키를 입력하세요(OS 키체인에만 저장). 먼저 오프라인으로 연습해도 됩니다."},
		IssueAPIKeyRejected:                {"AI가 이 키를 거부했어요", "잘못 입력했거나 만료·권한 부족일 수 있습니다. 설정에서 다시 붙여넣거나 다른 AI를 쓰세요."},
		IssueWorkspaceIDRequired:           {"Workspace ID를 확인하세요", "전용 워크스페이스 ID(영문, 숫자, 하이픈)를 입력하거나 비워 두면 기본값을 씁니다."},
		IssueSecretStoreUnavailable:        {"키체인을 열 수 없어요", "키를 일반 파일로 저장하지 않습니다. 잠금을 해제한 뒤 다시 시도하거나 오프라인으로 연습하세요."},
		IssueNoAuthorizedDisplay:           {"공유할 화면이 없어요", "허용한 화면을 찾을 수 없어 공유를 멈췄습니다(모니터를 뽑았나요?). 설정에서 다시 선택하세요."},
		IssueSensitiveWindowPaused:         {"민감한 화면이라 멈췄어요", "비밀번호나 결제 정보가 있을 수 있어 화면과 마이크를 껐습니다. 다른 창으로 바꾼 뒤 계속하세요."},
		IssueSelfPollutionDetected:         {"안전을 위해 화면 전송 중지", "앱 자체 창이 화면에 함께 찍혔을 수 있습니다. 세션을 끝내고 다시 시작하세요."},
		IssueExclusionDegraded:             {"일부 창은 제외할 수 없어요", "앱의 모든 창이 캡처에서 제외된다고 보장할 수 없습니다. 그 창에는 비공개 내용을 두지 마세요."},
		IssueNetworkDisconnected:           {"AI와의 연결이 끊겼어요", "연결이 끊겼거나 작업을 끝내지 못했습니다. 네트워크를 확인하고 다시 시도하세요."},
		IssueBudgetSoftWarning:             {"알림 금액에 도달했어요", "계속 쓰거나, 설정에서 예산을 조정하거나, 세션을 끝낼 수 있습니다."},
		IssueBudgetHardLimitReached:        {"한도에 도달해 중지했어요", "설정한 비용 또는 시간 한도입니다. 한도를 올리면 다시 시작할 수 있습니다."},
		IssueHotkeyUnavailable:             {"단축키가 사용 중이에요", "다른 앱이 음성 또는 긴급 중지 단축키를 쓰는 것 같습니다. 바와 트레이 메뉴는 됩니다."},
		IssueTogglePTTTimeout:              {"녹음이 길어 취소했어요", "녹음 한도를 넘어 AI에 요청하지 않았습니다. 필요하면 다시 말해 주세요."},
		IssueReauthorizationRequired:       {"설정이 바뀌어 종료했어요", "AI, 화면, 마이크 또는 개인정보 설정이 바뀌었습니다. 새 세션을 시작하세요."},
		IssueSessionNotStarted:             {"아직 대화를 시작하지 않았어요", "말하기 전에 세션을 시작하세요. 시작되지 않으면 설정에서 AI를 확인하세요."},
		IssueCaptureBackendUnavailable:     {"이 데스크톱 환경에서는 화면 캡처를 사용할 수 없습니다", "현재 환경에서 네이티브 화면 캡처를 시작할 수 없습니다(Linux Wayland는 xdg-desktop-portal과 PipeWire, X11은 DISPLAY를 확인하세요). 설정에서 화면 공유를 '끄기'로 전환하면 음성/텍스트 전용으로 사용할 수 있습니다."},
		IssueCaptureTransientBusy:          {"화면이 바뀌는 중이었어요", "캡처 중에 창이 움직여 사용하지 않았습니다. 화면이 멈추면 다시 시도하세요."},
		IssueOfflineSandboxTextOnly:        {"오프라인 샌드박스는 텍스트 연습만 지원합니다", "권한 없는 연습 모드입니다. 텍스트 질문을 입력하거나 설정에서 제공자를 구성한 뒤 음성을 사용하세요."},
		IssueCustomHTTPTextOnly:            {"사용자 지정 HTTP 모델은 텍스트·스크린샷만 지원", "이 엔드포인트는 실시간 오디오 스트림을 받지 않습니다. 텍스트 질문을 보내거나 실시간 음성 모델로 전환하세요."},
	},
	"es": {
		IssueScreenPermissionRequired:      {"No se puede ver la pantalla", "Activa Grabación de Pantalla en Ajustes del Sistema y verifica. También puedes practicar sin conexión."},
		IssueScreenPermissionRestartNeeded: {"Reinicia para aplicar el permiso", "macOS activa la grabación de pantalla al reiniciar. Después volverás a este paso."},
		IssueMicPermissionDenied:           {"No se te oye", "El micrófono está desactivado o no disponible. Puedes escribir; para la voz, actívalo en Ajustes."},
		IssueAPIKeyMissing:                 {"Aún no hay IA conectada", "Añade una clave API en Ajustes (solo en el llavero del sistema) o practica sin conexión."},
		IssueAPIKeyRejected:                {"La IA rechazó la clave", "Puede estar mal escrita, caducada o sin acceso. Pégala de nuevo en Ajustes o usa otra IA."},
		IssueWorkspaceIDRequired:           {"Revisa el Workspace ID", "Usa el ID de tu espacio dedicado (letras, números, guiones) o déjalo vacío."},
		IssueSecretStoreUnavailable:        {"No se puede abrir el llavero", "Las claves nunca se guardan en texto plano. Desbloquéalo y reintenta, o practica sin conexión."},
		IssueNoAuthorizedDisplay:           {"Ninguna pantalla elegida", "No hay pantalla autorizada (¿desconectada?). Se dejó de compartir; elige una en Ajustes."},
		IssueSensitiveWindowPaused:         {"En pausa: pantalla sensible", "Puede haber contraseñas o pagos; se detuvo la captura. Cambia de ventana y reanuda."},
		IssueSelfPollutionDetected:         {"Envío detenido por seguridad", "Las ventanas de la app pudieron capturarse. Finaliza la sesión y empieza otra."},
		IssueExclusionDegraded:             {"Algunas ventanas no se excluyen", "El sistema no puede excluir de la captura todas las ventanas de la app. No pongas nada privado en ellas."},
		IssueNetworkDisconnected:           {"Se perdió la conexión con la IA", "La conexión se cortó o el paso no terminó. Revisa la red e inténtalo otra vez."},
		IssueBudgetSoftWarning:             {"Gasto en el nivel de aviso", "Puedes seguir, ajustar el presupuesto en Ajustes o terminar la sesión."},
		IssueBudgetHardLimitReached:        {"Límite alcanzado, detenido", "Llegaste al límite de gasto o tiempo. Súbelo en Ajustes para volver a empezar."},
		IssueHotkeyUnavailable:             {"Un atajo está ocupado", "Otra app usa el atajo de voz o de parada. La barra y el menú siguen funcionando."},
		IssueTogglePTTTimeout:              {"Grabación demasiado larga", "Superó el límite y no se envió la petición a la IA. Repítelo si hace falta."},
		IssueReauthorizationRequired:       {"Ajustes cambiados", "Cambiaron la IA, la pantalla, el micrófono o la privacidad. Inicia otra sesión."},
		IssueSessionNotStarted:             {"Aún no hay sesión", "Inicia una sesión antes de hablar. Si no arranca, revisa la IA en Ajustes."},
		IssueCaptureBackendUnavailable:     {"Captura de pantalla no disponible en este escritorio", "La captura nativa no está disponible en este entorno (en Linux Wayland revisa xdg-desktop-portal y PipeWire; en X11 revisa DISPLAY). Puedes desactivar la compartición de pantalla en Ajustes para usar solo voz y texto."},
		IssueCaptureTransientBusy:          {"La pantalla estaba cambiando", "Una ventana se movió durante la captura y no se usó. Reintenta cuando se detenga."},
		IssueOfflineSandboxTextOnly:        {"El sandbox sin conexión solo admite texto", "Estás en el modo de práctica sin permisos. Usa texto para probar preguntas o configura un proveedor para voz."},
		IssueCustomHTTPTextOnly:            {"Los modelos HTTP personalizados solo admiten texto y captura", "Este endpoint no acepta audio PCM en bruto. Envía preguntas de texto o cambia a un proveedor de voz en tiempo real."},
	},
	"fr": {
		IssueScreenPermissionRequired:      {"L'écran n'est pas visible", "Autorisez l'enregistrement d'écran dans Réglages Système, puis vérifiez. Ou entraînez-vous hors ligne."},
		IssueScreenPermissionRestartNeeded: {"Redémarrage nécessaire", "macOS n'applique l'enregistrement d'écran qu'après un redémarrage. Vous reviendrez à cette étape."},
		IssueMicPermissionDenied:           {"On ne vous entend pas", "Micro désactivé ou indisponible. Vous pouvez écrire ; pour la voix, activez-le dans Réglages."},
		IssueAPIKeyMissing:                 {"Aucune IA connectée", "Ajoutez une clé API dans Réglages (conservée dans le trousseau) ou entraînez-vous hors ligne."},
		IssueAPIKeyRejected:                {"L'IA refuse cette clé", "Erreur de saisie, clé expirée ou sans accès ? Recollez-la dans Réglages ou changez d’IA."},
		IssueWorkspaceIDRequired:           {"Vérifiez le Workspace ID", "Saisissez l'ID de votre espace dédié (lettres, chiffres, tirets) ou laissez vide."},
		IssueSecretStoreUnavailable:        {"Trousseau inaccessible", "Les clés ne sont jamais écrites en clair. Déverrouillez-le ou entraînez-vous hors ligne."},
		IssueNoAuthorizedDisplay:           {"Aucun écran choisi", "Aucun écran autorisé disponible (débranché ?). Partage arrêté ; choisissez-en un dans Réglages."},
		IssueSensitiveWindowPaused:         {"En pause : écran sensible", "Mots de passe ou paiement possibles ; capture et micro coupés. Changez de fenêtre puis reprenez."},
		IssueSelfPollutionDetected:         {"Envoi arrêté par sécurité", "Les fenêtres de l'application ont pu être capturées. Terminez la session et recommencez."},
		IssueExclusionDegraded:             {"Certaines fenêtres restent visibles", "Le système ne peut pas exclure toutes les fenêtres de l'app de la capture. N'y affichez rien de privé."},
		IssueNetworkDisconnected:           {"Connexion à l'IA perdue", "La connexion a coupé ou l'étape a échoué. Vérifiez le réseau et réessayez."},
		IssueBudgetSoftWarning:             {"Seuil de dépense atteint", "Vous pouvez continuer, ajuster le budget dans Réglages ou terminer la session."},
		IssueBudgetHardLimitReached:        {"Limite atteinte, arrêt", "Limite de coût ou de durée atteinte. Augmentez-la dans Réglages pour recommencer."},
		IssueHotkeyUnavailable:             {"Raccourci déjà pris", "Une autre app utilise peut-être le raccourci voix ou arrêt. La barre et le menu fonctionnent."},
		IssueTogglePTTTimeout:              {"Enregistrement trop long", "La durée limite est dépassée ; aucune demande n'a été faite à l'IA. Répétez si besoin."},
		IssueReauthorizationRequired:       {"Réglages modifiés", "L'IA, l'écran, le micro ou la confidentialité ont changé. Démarrez une nouvelle session."},
		IssueSessionNotStarted:             {"Aucune session en cours", "Démarrez une session avant de parler. Sinon, vérifiez l'IA dans Réglages."},
		IssueCaptureBackendUnavailable:     {"Capture d'écran indisponible sur ce bureau", "La capture native est indisponible dans cet environnement (sous Linux Wayland vérifiez xdg-desktop-portal et PipeWire ; sous X11 vérifiez DISPLAY). Vous pouvez désactiver le partage d'écran dans Réglages pour le mode voix/texte uniquement."},
		IssueCaptureTransientBusy:          {"L'écran changeait", "Une fenêtre a bougé pendant la capture ; rien n'a été utilisé. Réessayez ensuite."},
		IssueOfflineSandboxTextOnly:        {"Le sandbox hors ligne accepte uniquement le texte", "Vous êtes en mode d'entraînement sans autorisation. Utilisez le texte ou configurez un fournisseur pour la voix."},
		IssueCustomHTTPTextOnly:            {"Les modèles HTTP personnalisés n'acceptent que texte et capture", "Ce point de terminaison n'accepte pas l'audio brut. Posez votre question par écrit ou passez à un fournisseur vocal en temps réel."},
	},
}

var localizedSensitiveSubReasons = map[string]map[string]string{
	"zh": {
		"secure_input_active":             "系统全局「安全键盘输入 (Secure Input)」正被占用（常见于 Terminal/iTerm2 勾选了安全键盘输入，或后台密码框/密码填充弹窗未关闭）。关闭对应安全输入后再点继续。",
		"terminal_protected":              "当前前台是受默认保护的终端窗口。请切换到普通窗口后点继续，或在「控制中心 → 隐私与预算」关闭「保护终端窗口」。",
		"browser_auth_or_payment_matched": "当前浏览器标签页包含登录、两步验证或支付结账页面。请先完成登录或切换到普通网页后再点继续。",
		"password_manager_matched":        "检测到密码管理器或钥匙串窗口，画面与麦克风采集已立即暂停。切回普通窗口后可点继续。",
		"os_marked_sensitive_app":         "检测到密码管理器或系统标记的敏感应用窗口，采集已立即暂停。切回普通窗口后可点继续。",
		"system_auth_or_lock_matched":     "检测到系统权限认证弹窗或锁屏界面，采集已立即暂停。认证完成后可点继续。",
		"custom_keyword_matched":          "当前窗口命中了您在「隐私与预算」中设置的自定义屏蔽关键词，采集已暂停。",
	},
	"en": {
		"secure_input_active":             "Secure Input is on (often Terminal's Secure Keyboard Entry or an open password field). Turn it off, then resume.",
		"terminal_protected":              "A protected Terminal window is currently active. Switch to a regular window to resume, or turn off 'Protect Terminals' in Control Center -> Privacy & Budget.",
		"browser_auth_or_payment_matched": "The active browser tab appears to be a sign-in, 2FA, or checkout page. Finish signing in or switch to a regular tab before clicking Resume.",
		"password_manager_matched":        "A password manager or Keychain window was detected. Close or unfocus it before clicking Resume.",
		"os_marked_sensitive_app":         "A password manager or OS-marked sensitive application was detected. Switch to a regular window before clicking Resume.",
		"system_auth_or_lock_matched":     "An OS authentication prompt or lock screen was detected. Complete or dismiss it before clicking Resume.",
		"custom_keyword_matched":          "The active window matched one of your custom blocked keywords in Control Center -> Privacy & Budget.",
	},
	"zh-TW": {
		"secure_input_active":             "系統全域「安全鍵盤輸入 (Secure Input)」正被佔用（常見於 Terminal/iTerm2 勾選了安全鍵盤輸入，或背景密碼框/自動填入彈窗未關閉）。釋放後再點繼續。",
		"terminal_protected":              "目前前景為受預設保護的終端機視窗。請切換到一般視窗後點繼續，或在「控制中心 → 隱私與預算」關閉「保護終端機視窗」。",
		"browser_auth_or_payment_matched": "目前瀏覽器分頁包含登入、兩步驟驗證或付款頁面。請先完成登入或切換至一般網頁後再點繼續。",
		"password_manager_matched":        "偵測到密碼管理員或鑰匙圈視窗，已立即暫停擷取。切回一般視窗後可點繼續。",
		"os_marked_sensitive_app":         "偵測到系統標記的敏感應用程式視窗，已立即暫停擷取。切回一般視窗後可點繼續。",
		"system_auth_or_lock_matched":     "偵測到系統認證視窗或鎖定畫面，已立即暫停擷取。完成後可點繼續。",
		"custom_keyword_matched":          "目前視窗命中了您在「隱私與預算」設定的自訂封鎖關鍵字，已暫停擷取。",
	},
	"ja": {
		"secure_input_active":             "OS全体の「セキュアキーボード入力 (Secure Input)」が有効です（Terminal/iTerm2の設定やパスワード欄・自動入力ポップアップが原因になりやすいです）。解除してから再開してください。",
		"terminal_protected":              "保護対象のターミナルが前面にあります。通常のウィンドウに切り替えるか、設定の「プライバシーと予算」でターミナル保護をオフにしてください。",
		"browser_auth_or_payment_matched": "ログイン・二要素認証・決済ページが前面にあります。ログインを完了するか別タブに切り替えてから再開してください。",
		"password_manager_matched":        "パスワード管理アプリまたはキーチェーンを検出したため一時停止しました。別のウィンドウに切り替えて再開してください。",
		"os_marked_sensitive_app":         "機密アプリを検出したため一時停止しました。通常のウィンドウに切り替えて再開してください。",
		"system_auth_or_lock_matched":     "OS認証ダイアログまたはロック画面を検出したため一時停止しました。",
		"custom_keyword_matched":          "「プライバシーと予算」のカスタム除外キーワードに一致したため一時停止しました。",
	},
	"de": {
		"secure_input_active":             "Die systemweite sichere Tastatureingabe (Secure Input) ist aktiv (oft durch Terminal/iTerm2 „Sichere Tastatureingabe“ oder ein Passwortfeld). Bitte deaktivieren und dann fortsetzen.",
		"terminal_protected":              "Ein geschütztes Terminal-Fenster ist aktiv. Wechseln Sie zu einem normalen Fenster oder deaktivieren Sie den Terminalschutz unter Datenschutz & Budget.",
		"browser_auth_or_payment_matched": "Ein Browser-Tab für Anmeldung, 2FA oder Zahlung ist aktiv. Wechseln Sie zu einem normalen Tab, bevor Sie fortsetzen.",
		"password_manager_matched":        "Ein Passwortmanager oder Schlüsselbund wurde erkannt. Schließen oder wechseln Sie das Fenster zum Fortsetzen.",
		"os_marked_sensitive_app":         "Eine als sensibel markierte Anwendung wurde erkannt. Wechseln Sie zu einem normalen Fenster zum Fortsetzen.",
		"system_auth_or_lock_matched":     "Ein System-Authentifizierungsdialog oder Sperrbildschirm ist aktiv.",
		"custom_keyword_matched":          "Das aktive Fenster entspricht einem benutzerdefinierten Sperrwort unter Datenschutz & Budget.",
	},
	"ko": {
		"secure_input_active":             "시스템 전역 보안 키보드 입력(Secure Input)이 활성화되어 있습니다(Terminal/iTerm2의 보안 키보드 입력 또는 비밀번호 입력창 확인). 해제 후 재개하세요.",
		"terminal_protected":              "보호된 터미널 창이 활성화되어 있습니다. 일반 창으로 전환하거나 개인정보 및 예산에서 터미널 보호를 끄세요.",
		"browser_auth_or_payment_matched": "로그인, 2단계 인증 또는 결제 브라우저 탭이 활성화되어 있습니다. 일반 탭으로 전환한 뒤 재개하세요.",
		"password_manager_matched":        "비밀번호 관리자 또는 키체인 창이 감지되었습니다. 일반 창으로 전환한 뒤 재개하세요.",
		"os_marked_sensitive_app":         "민감한 앱 창이 감지되어 일시정지되었습니다. 일반 창으로 전환한 뒤 재개하세요.",
		"system_auth_or_lock_matched":     "시스템 인증 창 또는 잠금 화면이 감지되어 일시정지되었습니다.",
		"custom_keyword_matched":          "개인정보 및 예산에 설정된 사용자 지정 차단 키워드와 일치하여 일시정지되었습니다.",
	},
	"es": {
		"secure_input_active":             "La Entrada Segura está activa (suele ser Terminal o un campo de contraseña abierto). Desactívala y reanuda.",
		"terminal_protected":              "Una ventana de Terminal protegida está activa. Cambia a una ventana normal o desactiva 'Proteger terminales' en Privacidad y Presupuesto.",
		"browser_auth_or_payment_matched": "La pestaña activa del navegador es de inicio de sesión, 2FA o pago. Cambia a una pestaña normal antes de reanudar.",
		"password_manager_matched":        "Se detectó un gestor de contraseñas o Llavero. Cambia a una ventana normal antes de reanudar.",
		"os_marked_sensitive_app":         "Se detectó una aplicación marcada como sensible. Cambia a una ventana normal antes de reanudar.",
		"system_auth_or_lock_matched":     "Se detectó un diálogo de autenticación del sistema o pantalla bloqueada.",
		"custom_keyword_matched":          "La ventana activa coincidió con una palabra clave bloqueada en Privacidad y Presupuesto.",
	},
	"fr": {
		"secure_input_active":             "La saisie sécurisée est active (souvent Terminal ou un champ de mot de passe ouvert). Désactivez-la, puis reprenez.",
		"terminal_protected":              "Une fenêtre de Terminal protégée est active. Passez à une fenêtre normale ou désactivez la protection des terminaux dans Confidentialité et budget.",
		"browser_auth_or_payment_matched": "L'onglet actif du navigateur correspond à une page de connexion, 2FA ou paiement. Passez à un onglet normal avant de reprendre.",
		"password_manager_matched":        "Un gestionnaire de mots de passe ou Trousseau a été détecté. Passez à une fenêtre normale avant de reprendre.",
		"os_marked_sensitive_app":         "Une application sensible a été détectée. Passez à une fenêtre normale avant de reprendre.",
		"system_auth_or_lock_matched":     "Une invite d'authentification système ou un écran verrouillé a été détecté.",
		"custom_keyword_matched":          "La fenêtre active correspond à un mot-clé bloqué dans Confidentialité et budget.",
	},
}

func sensitiveSubReasonSummariesBilingual(subReason string) (zh, en string, ok bool) {
	clean := SanitizeSensitiveSubReason(subReason)
	if clean == "" {
		return "", "", false
	}
	zhTxt, okZH := localizedSensitiveSubReasons["zh"][clean]
	enTxt, okEN := localizedSensitiveSubReasons["en"][clean]
	if !okZH || !okEN {
		return "", "", false
	}
	return zhTxt, enTxt, true
}

func localizedSensitiveSubReasonSummary(normLang, subReason string) (string, bool) {
	clean := SanitizeSensitiveSubReason(subReason)
	if clean == "" {
		return "", false
	}
	if m, ok := localizedSensitiveSubReasons[normLang]; ok {
		if txt, exists := m[clean]; exists && txt != "" {
			return txt, true
		}
	}
	if txt, exists := localizedSensitiveSubReasons["en"][clean]; exists && txt != "" {
		return txt, true
	}
	return "", false
}
