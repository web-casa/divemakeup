import type { SiteLocale } from './site-locales';

export interface ComplianceShellCopy {
  nav: {
    home: string;
    docs: string;
    skills: string;
    privacy: string;
    support: string;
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
  lastUpdatedLabel: string;
}

export const COMPLIANCE_SHELL_COPY: Record<SiteLocale, ComplianceShellCopy> = {
  en: {
    nav: {
      home: 'Home',
      docs: 'Docs',
      skills: 'Skills',
      privacy: 'Privacy Policy',
      support: 'Support',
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
    lastUpdatedLabel: 'Last updated',
  },
  zh: {
    nav: {
      home: '首页',
      docs: '中文文档',
      skills: '技能目录',
      privacy: '隐私政策',
      support: '技术支持',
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
    lastUpdatedLabel: '最后更新',
  },
  'zh-tw': {
    nav: {
      home: '首頁',
      docs: '文件中心',
      skills: '技能目錄',
      privacy: '隱私政策',
      support: '技術支援',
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
    lastUpdatedLabel: '最後更新',
  },
  ja: {
    nav: {
      home: 'ホーム',
      docs: 'ドキュメント',
      skills: 'スキル',
      privacy: 'プライバシーポリシー',
      support: 'サポート',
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
    lastUpdatedLabel: '最終更新日',
  },
  de: {
    nav: {
      home: 'Startseite',
      docs: 'Doku',
      skills: 'Skills',
      privacy: 'Datenschutz',
      support: 'Support',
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
    lastUpdatedLabel: 'Zuletzt aktualisiert',
  },
  ko: {
    nav: {
      home: '홈',
      docs: '문서',
      skills: '스킬',
      privacy: '개인정보 처리방침',
      support: '지원',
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
    lastUpdatedLabel: '최종 업데이트',
  },
  es: {
    nav: {
      home: 'Inicio',
      docs: 'Docs',
      skills: 'Skills',
      privacy: 'Privacidad',
      support: 'Soporte',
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
    lastUpdatedLabel: 'Última actualización',
  },
  fr: {
    nav: {
      home: 'Accueil',
      docs: 'Docs',
      skills: 'Skills',
      privacy: 'Confidentialité',
      support: 'Support',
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
    lastUpdatedLabel: 'Dernière mise à jour',
  },
};
