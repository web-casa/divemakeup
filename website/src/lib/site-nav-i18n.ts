import { SITE_LOCALE_META, type SiteLocale } from './site-locales';

export type SiteActivePage = 'home' | 'skills' | 'privacy' | 'support';

export interface SiteNavCopy {
  nav: {
    liveDemo: string;
    howItWorks: string;
    compare: string;
    downloads: string;
    skills: string;
    docs: string;
    getApp: string;
  };
  footer: {
    docs: string;
    skills: string;
    privacy: string;
    support: string;
    releases: string;
    disclaimer: string;
  };
  languageLabel: string;
  themeToDarkLabel: string;
  themeToLightLabel: string;
  openMenuLabel: string;
  closeMenuLabel: string;
  navigationLabel: string;
}

export function getDefaultLocaleHref(code: SiteLocale, activePage: SiteActivePage): string {
  const item = SITE_LOCALE_META[code];
  switch (activePage) {
    case 'home':
      return item.href;
    case 'skills':
      return item.skillsHref;
    case 'privacy':
      return item.privacyHref;
    case 'support':
      return item.supportHref;
  }
}

export const SITE_NAV_COPY: Record<SiteLocale, SiteNavCopy> = {
  en: {
    nav: {
      liveDemo: 'Live Demo',
      howItWorks: 'How it works',
      compare: 'Compare',
      downloads: 'Downloads',
      skills: 'Skills',
      docs: 'Docs',
      getApp: 'Get the app',
    },
    footer: {
      docs: 'Documentation',
      skills: 'Skills Catalog',
      privacy: 'Privacy Policy',
      support: 'Support',
      releases: 'GitHub Releases',
      disclaimer:
        'Skydive and ChatGPT are trademarks of OpenAI. Dive Makeup is an independent, 100% clean-room Apache-2.0 open-source project not affiliated with OpenAI.',
    },
    languageLabel: 'Language',
    themeToDarkLabel: 'Switch to Obsidian Ceramic dark mode',
    themeToLightLabel: 'Switch to Limestone Ceramic light mode',
    openMenuLabel: 'Open menu',
    closeMenuLabel: 'Close menu',
    navigationLabel: 'Navigation',
  },
  zh: {
    nav: {
      liveDemo: '在线交互体验',
      howItWorks: '核心体验',
      compare: '替代对比',
      downloads: '多平台下载',
      skills: '技能目录',
      docs: '文档',
      getApp: '获取应用',
    },
    footer: {
      docs: '中文文档',
      skills: '技能目录',
      privacy: '隐私政策',
      support: '技术支持',
      releases: 'GitHub Releases',
      disclaimer:
        'Skydive 与 ChatGPT 为 OpenAI 商标。Dive Makeup 为独立研发的 100% 洁净室 Apache-2.0 开源项目，与 OpenAI 无任何隶属、赞助或背书关系。',
    },
    languageLabel: '界面语言',
    themeToDarkLabel: '切换至曜石黑陶深色模式',
    themeToLightLabel: '切换至暖石灰岩浅色模式',
    openMenuLabel: '打开菜单',
    closeMenuLabel: '关闭菜单',
    navigationLabel: '站点导航',
  },
  'zh-tw': {
    nav: {
      liveDemo: '互動體驗',
      howItWorks: '核心體驗',
      compare: '替代對比',
      downloads: '多平台下載',
      skills: '技能目錄',
      docs: '文件',
      getApp: '取得應用',
    },
    footer: {
      docs: '文件中心',
      skills: '技能目錄',
      privacy: '隱私政策',
      support: '技術支援',
      releases: 'GitHub Releases',
      disclaimer:
        'Skydive 與 ChatGPT 為 OpenAI 商標。Dive Makeup 為獨立開發之 100% 潔淨室 Apache-2.0 開源專案，與 OpenAI 無任何隸屬、贊助或背書關係。',
    },
    languageLabel: '介面語言',
    themeToDarkLabel: '切換至曜石黑陶深色模式',
    themeToLightLabel: '切換至暖石灰岩淺色模式',
    openMenuLabel: '開啟選單',
    closeMenuLabel: '關閉選單',
    navigationLabel: '網站導覽',
  },
  ja: {
    nav: {
      liveDemo: 'ライブデモ',
      howItWorks: '仕組み',
      compare: '比較',
      downloads: 'ダウンロード',
      skills: 'スキル',
      docs: 'ドキュメント',
      getApp: 'アプリを入手',
    },
    footer: {
      docs: 'ドキュメント (EN)',
      skills: 'スキルカタログ',
      privacy: 'プライバシーポリシー',
      support: 'サポート',
      releases: 'GitHub Releases',
      disclaimer:
        'Skydive および ChatGPT は OpenAI の商標です。Dive Makeup は OpenAI と一切の提携・後援関係のない独立した 100% クリーンルーム Apache-2.0 オープンソースプロジェクトです。',
    },
    languageLabel: '言語',
    themeToDarkLabel: 'ダークモード（曜石セラミック）に切り替え',
    themeToLightLabel: 'ライトモード（ライムストーン）に切り替え',
    openMenuLabel: 'メニューを開く',
    closeMenuLabel: 'メニューを閉じる',
    navigationLabel: 'ナビゲーション',
  },
  de: {
    nav: {
      liveDemo: 'Live-Demo',
      howItWorks: 'Funktion',
      compare: 'Vergleich',
      downloads: 'Download',
      skills: 'Skills',
      docs: 'Doku',
      getApp: 'App laden',
    },
    footer: {
      docs: 'Dokumentation (EN)',
      skills: 'Skills-Katalog',
      privacy: 'Datenschutz',
      support: 'Support',
      releases: 'GitHub Releases',
      disclaimer:
        'Skydive und ChatGPT sind Marken von OpenAI. Dive Makeup ist ein unabhängiges Apache-2.0 Open-Source-Projekt ohne Verbindung zu OpenAI.',
    },
    languageLabel: 'Sprache',
    themeToDarkLabel: 'Zum dunklen Obsidian-Keramik-Modus wechseln',
    themeToLightLabel: 'Zum hellen Kalkstein-Keramik-Modus wechseln',
    openMenuLabel: 'Menü öffnen',
    closeMenuLabel: 'Menü schließen',
    navigationLabel: 'Navigation',
  },
  ko: {
    nav: {
      liveDemo: '라이브 데모',
      howItWorks: '작동 방식',
      compare: '비교',
      downloads: '다운로드',
      skills: '스킬',
      docs: '문서',
      getApp: '앱 받기',
    },
    footer: {
      docs: '문서 (EN)',
      skills: '스킬 카탈로그',
      privacy: '개인정보 처리방침',
      support: '지원',
      releases: 'GitHub Releases',
      disclaimer:
        'Skydive 및 ChatGPT는 OpenAI의 상표입니다. Dive Makeup은 OpenAI와 무관한 독립 100% 클린룸 Apache-2.0 오픈소스 프로젝트입니다.',
    },
    languageLabel: '언어',
    themeToDarkLabel: '옵시디언 세라믹 다크 모드로 전환',
    themeToLightLabel: '라임스톤 세라믹 라이트 모드로 전환',
    openMenuLabel: '메뉴 열기',
    closeMenuLabel: '메뉴 닫기',
    navigationLabel: '탐색',
  },
  es: {
    nav: {
      liveDemo: 'Demo en vivo',
      howItWorks: 'Cómo funciona',
      compare: 'Comparar',
      downloads: 'Descargas',
      skills: 'Skills',
      docs: 'Docs',
      getApp: 'Descargar app',
    },
    footer: {
      docs: 'Documentación (EN)',
      skills: 'Catálogo de Skills',
      privacy: 'Privacidad',
      support: 'Soporte',
      releases: 'GitHub Releases',
      disclaimer:
        'Skydive y ChatGPT son marcas registradas de OpenAI. Dive Makeup es un proyecto independiente Apache-2.0 de código abierto sin afiliación con OpenAI.',
    },
    languageLabel: 'Idioma',
    themeToDarkLabel: 'Cambiar al modo oscuro Cerámica Obsidiana',
    themeToLightLabel: 'Cambiar al modo claro Cerámica Caliza',
    openMenuLabel: 'Abrir menú',
    closeMenuLabel: 'Cerrar menú',
    navigationLabel: 'Navegación',
  },
  fr: {
    nav: {
      liveDemo: 'Démo live',
      howItWorks: 'Fonctionnement',
      compare: 'Comparer',
      downloads: 'Télécharger',
      skills: 'Skills',
      docs: 'Docs',
      getApp: "Obtenir l'app",
    },
    footer: {
      docs: 'Documentation (EN)',
      skills: 'Catalogue de Skills',
      privacy: 'Confidentialité',
      support: 'Support',
      releases: 'GitHub Releases',
      disclaimer:
        'Skydive et ChatGPT sont des marques déposées d’OpenAI. Dive Makeup est un projet indépendant Apache-2.0 open source sans affiliation avec OpenAI.',
    },
    languageLabel: 'Langue',
    themeToDarkLabel: 'Passer en mode sombre Céramique Obsidienne',
    themeToLightLabel: 'Passer en mode clair Céramique Calcaire',
    openMenuLabel: 'Ouvrir le menu',
    closeMenuLabel: 'Fermer le menu',
    navigationLabel: 'Navigation',
  },
};
