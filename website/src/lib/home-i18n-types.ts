export interface HomeLocaleCopy {
  metaTitle: string;
  metaDescription: string;
  nav: {
    howItWorks: string;
    liveDemo: string;
    craft: string;
    compare: string;
    downloads: string;
    docs: string;
    getApp: string;
  };
  hero: {
    line1: string;
    line2: string;
    subtitle: string;
    macTop: string;
    macMain: string;
    winTop: string;
    winMain: string;
    meta: string;
    windowLeftAlt: string;
    windowCenterAlt: string;
    windowRightAlt: string;
  };
  ecosystemLabel: string;
  quote: {
    strong: string;
    muted: string;
  };
  interactive: {
    title: string;
    subtitle: string;
    modeTutor: string;
    modeApproval: string;
    reset: string;
    liveBarStatus: string;
    liveBarPtt: string;
    liveBarStop: string;
    targets: {
      id: string;
      label: string;
      badge: string;
      transcript: string;
    }[];
    approvalCard: {
      title: string;
      action: string;
      target: string;
      gateNote: string;
      idleBtn: string;
      armingBtn: string;
      approvedBtn: string;
      stopNotice: string;
    };
  };
  stories: {
    title: string;
    items: {
      id: string;
      title: string;
      body: string;
      plateKey:
        | 'live-overlay'
        | 'onboarding-models'
        | 'models'
        | 'cli-bridge'
        | 'local-engine'
        | 'skills'
        | 'approval'
        | 'replay';
      plateLabel: string;
      accent: string;
    }[];
  };
  craft: {
    title: string;
    cards: {
      badge: string;
      title: string;
      body: string;
      plateKey: 'decision' | 'privacy' | 'windows' | 'grounding';
      alt: string;
    }[];
  };
  compare: {
    title: string;
    subtitle: string;
    colDim: string;
    colClosed: string;
    colDive: string;
    rows: [string, string, string][];
  };
  downloads: {
    title: string;
    subtitle: string;
    osDesc: {
      macos: string;
      windows: string;
      linux: string;
    };
    downloadBtn: string;
    docsBtn: string;
    mcpLabel: string;
    copyBtn: string;
    copiedBtn: string;
  };
  faq: {
    title: string;
    items: { q: string; a: string }[];
  };
  footer: {
    disclaimer: string;
    docs: string;
    privacy: string;
    support: string;
    releases: string;
  };
}
