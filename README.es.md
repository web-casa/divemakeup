<div align="center">

<p>
  <a href="./README.md">English</a> ·
  <a href="./README.zh-CN.md">简体中文</a> ·
  <a href="./README.zh-TW.md">繁體中文</a> ·
  <a href="./README.ja.md">日本語</a> ·
  <a href="./README.ko.md">한국어</a> ·
  <a href="./README.de.md">Deutsch</a> ·
  <strong>Español</strong> ·
  <a href="./README.fr.md">Français</a>
</p>

<img src="./packaging/assets/logo.svg" width="68" height="68" alt="Logo de Dive Makeup" />

<h1>Dive Makeup</h1>

<p>
  <strong>Dilo una vez y mira cómo sucede.</strong><br />
  Tutor visual de escritorio en tiempo real y compañero controlable de AI Computer Use de código abierto y multiplataforma — 100 % Pure Go + MyGo GPU nativa (~30 MB RAM, sin Electron).
</p>

<p>
  <a href="https://dive.makeup/es"><img src="https://img.shields.io/badge/Sitio%20web-dive.makeup-1B5CFF?style=flat-square&labelColor=ECEAE4" alt="Sitio web" /></a>
  <a href="https://github.com/web-casa/divemakeup/releases"><img src="https://img.shields.io/github/v/release/web-casa/divemakeup?style=flat-square&label=Versi%C3%B3n&labelColor=ECEAE4&color=1B5CFF" alt="Última versión" /></a>
  <a href="https://github.com/web-casa/divemakeup/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/web-casa/divemakeup/ci.yml?branch=main&style=flat-square&label=CI&labelColor=ECEAE4&color=0F6B3E" alt="Estado de CI" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/License-Apache_2.0-141821?style=flat-square&labelColor=ECEAE4" alt="Licencia Apache-2.0" /></a>
</p>

<p>
  <a href="https://www.aat.ee/projects/dive-makeup" target="_blank" rel="noopener" title="aat.ee Top 1 Daily Winner"><picture><source media="(prefers-color-scheme: dark)" srcset="https://www.aat.ee/images/badges/top1-dark.svg" /><img src="https://www.aat.ee/images/badges/top1-light.svg" alt="aat.ee Top 1 Daily Winner" height="44" /></picture></a>&nbsp;&nbsp;<a href="https://hicyou.com" target="_blank" rel="dofollow" title="Featured on HiCyou"><picture><source media="(prefers-color-scheme: dark)" srcset="https://hicyou.com/badge/featured-dark.svg" /><img src="https://hicyou.com/badge/featured-light.svg" alt="Featured on HiCyou" height="44" /></picture></a>
</p>

<p>
  <a href="#galería">Galería</a> ·
  <a href="#por-qué-dive-makeup">Ventajas</a> ·
  <a href="#descargas">Descargas</a> ·
  <a href="#inicio-rápido">Inicio rápido</a> ·
  <a href="#seguridad-y-arquitectura">Arquitectura</a> ·
  <a href="https://dive.makeup/es/skills">Catálogo de Skills</a>
</p>

<br />

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./docs/assets/readme/es/hero-dark.png" />
  <source media="(prefers-color-scheme: light)" srcset="./docs/assets/readme/es/hero-light.png" />
  <img src="./docs/assets/readme/es/hero-light.png" width="100%" alt="Interfaz Deep/Shallow Water y Xiaoqian de Dive Makeup v0.10.0" />
</picture>

</div>

> [!NOTE]
> **Solo canales oficiales**: **[dive.makeup](https://dive.makeup)** y **[github.com/web-casa/divemakeup](https://github.com/web-casa/divemakeup)** son las únicas fuentes oficiales. Dominios como `divemakeup.cn` o `divemakeup.com` **no** están afiliados. Verifica siempre `SHA256SUMS.txt`.

---

## Novedades de v0.10.0

- **Temas duales Deep/Shallow Water y mascota Xiaoqian** — Ahorro energético de `0fps` en reposo, nuevos iconos de app y bandeja, onboarding con capas de superficie marina y 3 escenas vectoriales de práctica.
- **Quick Settings de 4 tarjetas en un solo scroll** — Selector de idioma desplegable, **Response Style** efectivo, preset **DeepSeek · Flash** y conservación de credenciales personalizadas en Keychain.
- **KV-Cache Append-Only + Reflector System-1/2 con mismo prefijo** — Evaluación de caja negra en SO real **Windows 11** Core 5 en `Skydive-Arena`: **`GLM-5.4` `443.0`**, **`DeepSeek-V4.1-Flash` `416.6` (media de 2 ejecuciones `342.1`)** y **`MiniMax-M4` `319.2`**.
- **Voz a acción ultrarrápida, CUA de largo recorrido y correcciones** — SoM de 48 elementos, pasos dinámicos `15→25` con reanudación en un clic, MCP Observe `WindowLock` acotado (`#34`), correcciones `#28`/`#32`–`#37` y [`SECURITY.md`](./SECURITY.md).

Consulta **[`CHANGELOG.md`](./CHANGELOG.md)** o **[GitHub Releases](https://github.com/web-casa/divemakeup/releases)** para el historial completo.

---

## Galería

<table>
  <tr>
    <td width="50%" align="center">
      <img src="./docs/screenshots/es/task-panel-showcase.png" width="100%" alt="Isla flotante en 3 estados y panel de tareas unificado" />
      <br /><sub><strong>Isla flotante y panel de tareas unificado</strong><br />Reposo · Onda de voz · Paso en curso · Repetir y Deshacer sin LLM</sub>
    </td>
    <td width="50%" align="center">
      <img src="./docs/screenshots/es/macos-real-desktop.png" width="100%" alt="Centro de control de 3 pestañas en macOS" />
      <br /><sub><strong>Centro de control de 3 pestañas (macOS)</strong><br />Plataforma activa y voz al frente, enrutamiento avanzado desplegable</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="./docs/screenshots/es/onboarding-models.png" width="100%" alt="Guía de 3 pasos y configuración IA 2+2" />
      <br /><sub><strong>Guía de 3 pasos y configuración 2+2</strong><br />Plataformas multimodelo, puentes CLI, 5 motores locales y claves API</sub>
    </td>
    <td width="50%" align="center">
      <img src="./docs/screenshots/es/macos-dark-desktop.png" width="100%" alt="Modo oscuro cerámica obsidiana en macOS" />
      <br /><sub><strong>Modo oscuro cerámica obsidiana (macOS)</strong><br />Superficie mate con azul cobalto Klein y contraste WCAG AA completo</sub>
    </td>
  </tr>
</table>

<details>
<summary><strong>Ver más pantallas (Skills de escritorio, 5 motores locales, aprobación aislada y Replay)</strong></summary>

<table>
  <tr>
    <td width="50%" align="center">
      <img src="./docs/screenshots/es/skills-practice.png" width="100%" alt="13 Desktop Skills oficiales" />
      <br /><sub><strong>13 Desktop Skills oficiales</strong> — Guías visuales firmadas con Ed25519</sub>
    </td>
    <td width="50%" align="center">
      <img src="./docs/screenshots/es/control-center-local-engine.png" width="100%" alt="Motor local de 5 backends" />
      <br /><sub><strong>Motor local de 5 backends</strong> — <code>llama-server</code> integrado, Ollama, LM Studio, Lemonade y oMLX</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="./docs/screenshots/es/isolated-approval.png" width="100%" alt="Ventana de aprobación aislada" />
      <br /><sub><strong>Aprobación aislada</strong> — Proceso independiente + clic físico armado de 350ms</sub>
    </td>
    <td width="50%" align="center">
      <img src="./docs/screenshots/es/replay-timeline.png" width="100%" alt="Línea de tiempo Replay nativa" />
      <br /><sub><strong>Replay nativo GPU</strong> — Auditoría paso a paso con datos censurados</sub>
    </td>
  </tr>
</table>

</details>

---

## Por qué Dive Makeup

| Dimensión | Dive Makeup `v0.10.0` | Asistentes cerrados |
| :--- | :--- | :--- |
| **Plataformas** | **macOS 14+**, **Windows 10/11**, **Linux (Wayland y X11)** (`arm64` / `amd64`) | Un solo SO / versión más reciente |
| **Consumo** | **100 % Pure Go + MyGo GPU** (~30 MB RAM, `CGO_ENABLED=0`) | Motor web pesado |
| **Modelos** | **BYOK + bóveda de 12 plataformas + 5 motores locales gratuitos + puentes CLI** (`Qwen3.8-Omni-Flash-Realtime`, `Qwen4-Max`, `Gemini 4 Live`, `OpenAI Realtime 2.1`, `GPT-6.3 Astra`, `Claude Sonnet 5.6`, `GLM-5.4`, `DeepSeek-V4.1-Flash`, `MOSS Nex-N2.6`, Ollama, etc.) | Bloqueado a un proveedor |
| **Seguridad** | **4 niveles de seguridad**, proceso de aprobación aislado, control inmediato `&lt;15ms` y **Deshacer sin LLM** | Permisos opacos |
| **Ecosistema** | **13 Skills visuales firmadas** ([`dive.makeup/es/skills`](https://dive.makeup/es/skills)) + **MCP 2.0** | Plugins cerrados |
| **Licencia** | **`Apache-2.0`** | Propietario |

---

## Benchmark `Skydive-Arena` en SO real

Evaluado de extremo a extremo en un escritorio real **Windows 11 LTSC 2024 (`26100.1742`)** mediante capturas puras, `SendInput` nativo y `SafetyBroker` (**cero inyección DOM/CDP**, upstream `MiG-NJU/MiniSkydive` @ `ff8065f`):

<p align="center">
  <img src="./docs/assets/readme/en/benchmark.svg" width="100%" alt="Benchmark Dive Makeup v0.10.0 Skydive-Arena en Windows 11 Core 5" />
</p>

| Ejecución / Referencia | Canal y modo | Media Core 5 | vs `20.0` | Aciertos KV-Cache |
| :--- | :--- | :---: | :---: | :---: |
| **`GLM-5.4`** (`Sys12`) | OpenCode Go · `prefix_cache` (`64f`) | **`443.0`** | **`22.15×`** | `53.7%` |
| **`DeepSeek-V4.1-Flash`** (`Sys12`, pico) | OpenCode Go · `prefix_cache` (`64f`) | **`416.6`** (media de 2 ejecuciones `342.1`) | **`20.83×`** | `61.1%` |
| **`MiniMax-M4`** (`Sys12`) | OpenCode Go · `prefix_cache` (`64f`) | **`319.2`** | **`15.96×`** | **`67.8%`** |
| `Baseline CUA` *(Paper Core 5)* | Referencia multimodal `arXiv:2612.35593` | `618.8` | — | — |
| `v0.9.3 Baseline inicial` | `deepseek-v4.1-flash` · `single_turn + off` | `20.0` | `1.00×` | — |

<sub>En visión discreta (`0.1–0.5 Hz`), supera en Core 5 a los CUAs en tiempo real `Open-Skydive` (`292.0`) y `Freefall` (`335.2`). Informe completo, capturas y reproducción con `dive-eval`: **[`docs/SKYDIVE_ARENA_BENCHMARK.md`](./docs/SKYDIVE_ARENA_BENCHMARK.md)**.</sub>

---

## Cómo funciona

<p align="center">
  <img src="./docs/assets/readme/en/workflow.svg" width="100%" alt="Flujo seguro en cuatro pasos" />
</p>

---

## Descargas

Descarga instaladores verificados en **[GitHub Releases](https://github.com/web-casa/divemakeup/releases/latest)** o **[dive.makeup/es](https://dive.makeup/es)**:

| Plataforma | Arquitecturas | Paquetes | Notas |
| :--- | :--- | :--- | :--- |
| **macOS 14+** | `arm64`, `amd64` | `.dmg`, `.app.tar.gz` | Firmado y notarizado con Apple Developer ID |
| **Windows 10/11** | `amd64`, `arm64` | `-portable.zip`, `.msix` | DXGI, mapeo HDR y UIA ([política de firma](docs/CODE_SIGNING_POLICY.md)) |
| **Linux** | `amd64`, `arm64` | `.deb`, `.rpm`, `.pkg.tar.zst`, `.tar.gz`, AUR `divemakeup-bin` | Wayland Portal/PipeWire y X11 (`purego`, `CGO_ENABLED=0`) |

---

## Inicio rápido

Requiere **Go 1.27.5** (`GOTOOLCHAIN=local`). Inicia siempre mediante `dive-launcher`:

```bash
go build -o bin/ ./cmd/...
./bin/dive-launcher --lang es

# Generar configuración MCP 2.0 (antigravity | claude | cursor | codex | opencode | all)
./bin/dive-launcher --print-mcp-config --mcp-host claude
```

<details>
<summary><strong>Verificación para desarrolladores, diagnósticos y empaquetado local</strong></summary>

```bash
./bin/dive-launcher --doctor --json
./bin/dive-launcher --eval
./scripts/check_gates.sh
./scripts/check_third_party_licenses.sh
```

</details>

---

## Seguridad y arquitectura

<p align="center">
  <img src="./docs/assets/readme/en/architecture.svg" width="100%" alt="Arquitectura multiproceso de defensa en profundidad" />
</p>

<details>
<summary><strong>Documentos de diseño (ADR) y cumplimiento</strong></summary>

- [Benchmark Skydive-Arena](docs/SKYDIVE_ARENA_BENCHMARK.md) · [Sistema de diseño](docs/DESIGN.md) · [Changelog](CHANGELOG.md) · [Hoja de ruta](docs/ROADMAP.md) · [QA y E2E](qa/README.md)
- [ADR-0001](docs/adr/0001-architecture-baseline.md) · [ADR-0002](docs/adr/0002-m1-readonly-boundaries.md) · [ADR-0003](docs/adr/0003-m15-controlled-execution.md) · [ADR-0004](docs/adr/0004-unified-launcher-roleui-ipc.md) · [ADR-0005](docs/adr/0005-m15-optional-accessibility-boundaries.md) · [ADR-0006](docs/adr/0006-cli-subscription-bridge-trust-boundary.md)
- [Privacidad](https://dive.makeup/es/privacy) · [Apache-2.0](LICENSE)

</details>

---

<p align="center">
  <sub>Código abierto <a href="LICENSE">Apache-2.0</a> · Proyecto independiente, sin afiliación con OpenAI ni Skydive.</sub>
</p>
