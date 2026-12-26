import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { getSkillDetailHref, type SiteLocale } from './site-locales';
import { SKILLS_LOCALIZED_A } from './skills-localized-a';
import { SKILLS_LOCALIZED_B } from './skills-localized-b';
import { SKILLS_UI_COPY } from './skills-ui-copy';
import type {
  LocalizedSkillCatalogMap,
  LocalizedSkillCopy,
  LocalizedSkillStep,
  SkillCategory,
  SkillSourceKind,
  SkillsDetailUiCopy,
  SkillsUiCopy,
} from './skills-i18n-types';

export { SKILLS_UI_COPY };
export type {
  LocalizedSkillCatalogMap,
  LocalizedSkillCopy,
  LocalizedSkillStep,
  SkillCategory,
  SkillSourceKind,
  SkillsDetailUiCopy,
  SkillsUiCopy,
};

export const REGISTRY_KEY_ID = 'dive-skills-2026-v1';
export const REGISTRY_PUBLIC_KEY_HEX =
  'de99f786255ed0452971033fa9717e823cbaeb8969776284ee88aed3e41bae39';

export const SKILLS_LOCALIZED: Record<SiteLocale, LocalizedSkillCatalogMap> = {
  ...SKILLS_LOCALIZED_A,
  ...SKILLS_LOCALIZED_B,
};

export const SKILL_CATEGORY_ORDER: readonly SkillCategory[] = [
  'design-media',
  'dev-ops',
  'productivity',
] as const;

export const SKILL_OS_ORDER = ['darwin', 'windows', 'linux'] as const;
export type SkillOsCode = (typeof SKILL_OS_ORDER)[number];

export const SKILL_OS_LABELS: Record<string, string> = {
  darwin: 'macOS',
  windows: 'Windows',
  linux: 'Linux',
};

const SKILL_CATEGORY_MAP: Record<string, SkillCategory> = {
  'photoshop-export-transparent-png': 'design-media',
  'figma-auto-layout-export': 'design-media',
  'blender-bevel-modifier-render': 'design-media',
  'davinci-resolve-subtitle-export': 'design-media',
  'obs-studio-mic-noise-suppression': 'design-media',
  'vscode-go-delve-debug': 'dev-ops',
  'docker-desktop-container-logs': 'dev-ops',
  'github-desktop-resolve-merge-conflict': 'dev-ops',
  'proxmox-ve-vm-snapshot': 'dev-ops',
  'cloudflare-dashboard-dns-ssl-check': 'dev-ops',
  'wordpress-permalink-ssl-check': 'dev-ops',
  'excel-pivot-table-summary': 'productivity',
  'system-files-batch-rename': 'productivity',
};

const SKILL_SOURCE_MAP: Record<string, SkillSourceKind> = {
  'blender-bevel-modifier-render': 'starter',
  'excel-pivot-table-summary': 'starter',
  'photoshop-export-transparent-png': 'starter',
  'proxmox-ve-vm-snapshot': 'starter',
  'vscode-go-delve-debug': 'starter',
  'wordpress-permalink-ssl-check': 'starter',
  'cloudflare-dashboard-dns-ssl-check': 'catalog',
  'davinci-resolve-subtitle-export': 'catalog',
  'docker-desktop-container-logs': 'catalog',
  'figma-auto-layout-export': 'catalog',
  'github-desktop-resolve-merge-conflict': 'catalog',
  'obs-studio-mic-noise-suppression': 'catalog',
  'system-files-batch-rename': 'catalog',
};

export type SkillCueKind = 'spotlight' | 'ghost_cursor' | 'step_card' | 'callout';

export interface SkillParameterInfo {
  name: string;
  type: string;
  defaultValue?: string;
  allowedValues: string[];
  description: string;
}

export interface SkillStepMeta {
  id: string;
  cueKind: SkillCueKind;
}

export interface RegistryRelease {
  schema_version: number;
  key_id: string;
  release_seq: number;
  generated_at_utc: string;
  expires_at_utc: string;
  index_path: string;
  index_sha256: string;
  index_size_bytes: number;
  revoked_path: string;
  revoked_sha256: string;
  revoked_size_bytes: number;
}

export interface RawRegistrySkillEntry {
  name: string;
  version: string;
  description: string;
  license: string;
  author: string;
  os: string[];
  apps: string[];
  execution_mode: 'guide_only' | 'assisted_confirm';
  risk_ceiling: 'L0' | 'L1' | 'L2' | 'L3';
  has_scripts: boolean;
  manifest_url: string;
  manifest_sha256: string;
  skill_sha256?: string;
}

export interface RegistrySkillEntry extends RawRegistrySkillEntry {
  title: string;
  summary: string;
  stepCount: number;
  category: SkillCategory;
  sourceKind: SkillSourceKind;
  rawMarkdown: string;
  parameters: SkillParameterInfo[];
  stepMeta: SkillStepMeta[];
  tags: string[];
}

export interface RegistryIndex {
  schema_version: number;
  generated_at_utc: string;
  skills: RegistrySkillEntry[];
}

export interface SkillsCatalogSnapshot {
  release: RegistryRelease;
  index: RegistryIndex;
}

export interface LocalizedSkillCardItem {
  name: string;
  version: string;
  category: SkillCategory;
  sourceKind: SkillSourceKind;
  os: string[];
  apps: string[];
  title: string;
  summary: string;
  appLabel: string;
  stepCount: number;
  detailHref: string;
  searchTokens: string;
}

export interface LocalizedSkillDetailStep extends LocalizedSkillStep {
  id: string;
  cueKind: SkillCueKind;
}

export interface LocalizedSkillDetailModel {
  locale: SiteLocale;
  name: string;
  version: string;
  license: string;
  author: string;
  os: string[];
  apps: string[];
  execution_mode: 'guide_only' | 'assisted_confirm';
  risk_ceiling: 'L0' | 'L1' | 'L2' | 'L3';
  has_scripts: boolean;
  manifest_url: string;
  manifest_sha256: string;
  skill_sha256?: string;
  manifestHref: string;
  skillMdHref: string;
  detailHref: string;
  category: SkillCategory;
  sourceKind: SkillSourceKind;
  title: string;
  summary: string;
  appLabel: string;
  whenToUse: string;
  triggerExample: string;
  compatibility: string;
  prerequisites: string[];
  parameters: SkillParameterInfo[];
  tags: string[];
  steps: LocalizedSkillDetailStep[];
  rawMarkdown: string;
}

function titleCaseFallback(name: string): string {
  return name
    .split('-')
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

function unquoteYaml(value: string): string {
  const trimmed = value.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1).replace(/\\"/g, '"').replace(/\\'/g, "'");
  }
  return trimmed;
}

function parseYamlStringArray(value: string): string[] {
  const trimmed = value.trim();
  if (!trimmed.startsWith('[') || !trimmed.endsWith(']')) {
    return [];
  }
  const inner = trimmed.slice(1, -1).trim();
  if (!inner) {
    return [];
  }
  const items: string[] = [];
  let current = '';
  let quote: '"' | "'" | null = null;
  for (let i = 0; i < inner.length; i += 1) {
    const ch = inner[i];
    if (quote) {
      if (ch === quote && inner[i - 1] !== '\\') {
        quote = null;
      } else {
        current += ch;
      }
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      continue;
    }
    if (ch === ',') {
      const cleaned = unquoteYaml(current);
      if (cleaned) items.push(cleaned);
      current = '';
      continue;
    }
    current += ch;
  }
  const tail = unquoteYaml(current);
  if (tail) items.push(tail);
  return items;
}

function normalizeCueKind(value: string): SkillCueKind {
  switch (value.trim()) {
    case 'spotlight':
    case 'ghost_cursor':
    case 'step_card':
    case 'callout':
      return value.trim() as SkillCueKind;
    default:
      return 'step_card';
  }
}

function parseYamlBlockSection(frontmatter: string, key: string): string[] {
  const lines = frontmatter.split('\n');
  let startIdx = -1;
  let baseIndent = -1;
  for (let i = 0; i < lines.length; i += 1) {
    const match = lines[i].match(new RegExp(`^(\\s*)${key}:\\s*$`));
    if (match) {
      startIdx = i + 1;
      baseIndent = match[1].length;
      break;
    }
  }
  if (startIdx === -1) return [];

  const collected: string[] = [];
  for (let i = startIdx; i < lines.length; i += 1) {
    const line = lines[i];
    if (line.trim() === '') {
      collected.push(line);
      continue;
    }
    const indent = line.match(/^(\s*)/)?.[1].length ?? 0;
    if (indent <= baseIndent) {
      break;
    }
    collected.push(line);
  }
  return collected;
}

function parseTags(frontmatter: string): string[] {
  const match = frontmatter.match(/^\s*tags:\s*(.+)$/m);
  if (!match) return [];
  const raw = match[1].trim();
  if (raw.startsWith('[') && raw.endsWith(']')) {
    return parseYamlStringArray(raw);
  }
  return unquoteYaml(raw)
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

function parseParameters(frontmatter: string): SkillParameterInfo[] {
  const lines = parseYamlBlockSection(frontmatter, 'parameters');
  if (lines.length === 0) return [];

  const params: SkillParameterInfo[] = [];
  let current: SkillParameterInfo | null = null;

  const commit = () => {
    if (current && current.name) {
      params.push(current);
    }
    current = null;
  };

  for (const line of lines) {
    const itemStart = line.match(/^\s*-\s+name:\s*(.+)$/);
    if (itemStart) {
      commit();
      current = {
        name: unquoteYaml(itemStart[1]),
        type: 'string',
        allowedValues: [],
        description: '',
      };
      continue;
    }
    if (!current) continue;

    const kv = line.match(/^\s+([a-z_]+):\s*(.*)$/);
    if (!kv) continue;
    const [, field, rawVal] = kv;
    if (field === 'type') {
      current.type = unquoteYaml(rawVal);
    } else if (field === 'default') {
      current.defaultValue = unquoteYaml(rawVal);
    } else if (field === 'allowed_values') {
      current.allowedValues = parseYamlStringArray(rawVal);
    } else if (field === 'description') {
      current.description = unquoteYaml(rawVal);
    }
  }

  commit();
  return params;
}

function parseStepMeta(frontmatter: string): SkillStepMeta[] {
  const lines = parseYamlBlockSection(frontmatter, 'steps');
  if (lines.length === 0) return [];

  const steps: SkillStepMeta[] = [];
  let currentId: string | null = null;
  let currentCueKind: SkillCueKind = 'step_card';
  let inVisualCue = false;
  let visualCueIndent = -1;

  const commit = () => {
    if (currentId) {
      steps.push({ id: currentId, cueKind: currentCueKind });
    }
    currentId = null;
    currentCueKind = 'step_card';
    inVisualCue = false;
    visualCueIndent = -1;
  };

  for (const line of lines) {
    const stepStart = line.match(/^\s*-\s+id:\s*(.+)$/);
    if (stepStart) {
      commit();
      currentId = unquoteYaml(stepStart[1]);
      continue;
    }
    if (!currentId || line.trim() === '') continue;

    const indent = line.match(/^(\s*)/)?.[1].length ?? 0;
    if (inVisualCue && indent <= visualCueIndent) {
      inVisualCue = false;
    }

    const vcStart = line.match(/^(\s*)visual_cue:\s*$/);
    if (vcStart) {
      inVisualCue = true;
      visualCueIndent = vcStart[1].length;
      continue;
    }

    if (inVisualCue) {
      const kindMatch = line.match(/^\s*kind:\s*(.+)$/);
      if (kindMatch) {
        currentCueKind = normalizeCueKind(unquoteYaml(kindMatch[1]));
      }
    }
  }

  commit();
  return steps;
}

function extractSkillMetadata(
  markdown: string,
  fallbackName: string,
): {
  title: string;
  stepCount: number;
  parameters: SkillParameterInfo[];
  stepMeta: SkillStepMeta[];
  tags: string[];
} {
  let frontmatter = '';
  let body = markdown;
  if (markdown.startsWith('---\n')) {
    const closeIdx = markdown.indexOf('\n---\n', 4);
    if (closeIdx !== -1) {
      frontmatter = markdown.slice(4, closeIdx);
      body = markdown.slice(closeIdx + 5);
    }
  }

  const h1Match = body.match(/^#\s+(.+)$/m);
  const rawTitle = h1Match?.[1]?.trim() ?? '';
  const cleanedTitle = rawTitle
    ? rawTitle.replace(/\s+Guide(?=\s*\(|$)/i, '').trim()
    : titleCaseFallback(fallbackName);

  const stepMeta = frontmatter ? parseStepMeta(frontmatter) : [];
  const parameters = frontmatter ? parseParameters(frontmatter) : [];
  const tags = frontmatter ? parseTags(frontmatter) : [];

  let stepCount = stepMeta.length;
  if (stepCount === 0) {
    stepCount = (body.match(/^###\s+Step\b/gim) ?? []).length;
  }

  return {
    title: cleanedTitle || titleCaseFallback(fallbackName),
    stepCount,
    parameters,
    stepMeta,
    tags,
  };
}

function deriveSummary(description: string): string {
  const trimmed = description.trim();
  const stripped = trimmed.replace(/\s+Use when\b[\s\S]*$/i, '').trim();
  return stripped || trimmed;
}

function resolveCategory(slug: string): SkillCategory {
  return SKILL_CATEGORY_MAP[slug] ?? 'dev-ops';
}

function resolveSourceKind(slug: string): SkillSourceKind {
  return SKILL_SOURCE_MAP[slug] ?? 'catalog';
}

export function sortSkillOsList(osList: string[]): string[] {
  return [...osList].sort((a, b) => {
    const ia = SKILL_OS_ORDER.indexOf(a as SkillOsCode);
    const ib = SKILL_OS_ORDER.indexOf(b as SkillOsCode);
    return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
  });
}

let cachedSnapshot: SkillsCatalogSnapshot | null = null;

export function loadSkillsCatalog(): SkillsCatalogSnapshot {
  if (cachedSnapshot) {
    return cachedSnapshot;
  }
  const baseDir = join(process.cwd(), 'public', 'skills', 'v1');
  const release = JSON.parse(readFileSync(join(baseDir, 'release.json'), 'utf8')) as RegistryRelease;
  const rawIndex = JSON.parse(readFileSync(join(baseDir, 'index.json'), 'utf8')) as {
    schema_version: number;
    generated_at_utc: string;
    skills: RawRegistrySkillEntry[];
  };

  const skills: RegistrySkillEntry[] = rawIndex.skills.map((skill) => {
    const mdPath = join(baseDir, 'packages', skill.name, skill.version, 'SKILL.md');
    let title = titleCaseFallback(skill.name);
    let stepCount = 0;
    let rawMarkdown = '';
    let parameters: SkillParameterInfo[] = [];
    let stepMeta: SkillStepMeta[] = [];
    let tags: string[] = [];

    if (existsSync(mdPath)) {
      rawMarkdown = readFileSync(mdPath, 'utf8');
      const extracted = extractSkillMetadata(rawMarkdown, skill.name);
      title = extracted.title;
      stepCount = extracted.stepCount;
      parameters = extracted.parameters;
      stepMeta = extracted.stepMeta;
      tags = extracted.tags;
    }

    return {
      ...skill,
      os: sortSkillOsList(skill.os),
      title,
      summary: deriveSummary(skill.description),
      stepCount,
      category: resolveCategory(skill.name),
      sourceKind: resolveSourceKind(skill.name),
      rawMarkdown,
      parameters,
      stepMeta,
      tags,
    };
  });

  cachedSnapshot = {
    release,
    index: {
      schema_version: rawIndex.schema_version,
      generated_at_utc: rawIndex.generated_at_utc,
      skills,
    },
  };
  return cachedSnapshot;
}

export function getAllSkillSlugs(): string[] {
  return loadSkillsCatalog().index.skills.map((skill) => skill.name);
}

function getLocalizedEntry(locale: SiteLocale, slug: string): LocalizedSkillCopy | undefined {
  return SKILLS_LOCALIZED[locale]?.[slug] ?? SKILLS_LOCALIZED.en?.[slug];
}

function toCardItem(locale: SiteLocale, skill: RegistrySkillEntry): LocalizedSkillCardItem {
  const localized = getLocalizedEntry(locale, skill.name);
  const title = localized?.title ?? skill.title;
  const summary = localized?.summary ?? skill.summary;
  const appLabel = localized?.appLabel ?? skill.apps.join(' · ');
  const stepCount = localized?.steps.length ?? skill.stepCount;

  const searchTokens = [
    title,
    summary,
    appLabel,
    skill.name,
    skill.title,
    skill.summary,
    ...skill.apps,
    ...skill.tags,
    ...skill.os,
    ...skill.os.map((code) => SKILL_OS_LABELS[code] ?? code),
    localized?.whenToUse ?? '',
    localized?.triggerExample ?? '',
  ]
    .join(' ')
    .toLowerCase();

  return {
    name: skill.name,
    version: skill.version,
    category: skill.category,
    sourceKind: skill.sourceKind,
    os: skill.os,
    apps: skill.apps,
    title,
    summary,
    appLabel,
    stepCount,
    detailHref: getSkillDetailHref(locale, skill.name),
    searchTokens,
  };
}

export function getLocalizedSkillCardItems(locale: SiteLocale): LocalizedSkillCardItem[] {
  return loadSkillsCatalog().index.skills.map((skill) => toCardItem(locale, skill));
}

const PARAMETER_DESCRIPTIONS_I18N: Record<string, Record<SiteLocale, string>> = {
  bevel_segments: {
    en: 'Number of bevel subdivision segments (higher values produce smoother rounded highlights).',
    zh: '倒角细分段数（数值越高，边缘高光过渡越圆润平滑）。',
    'zh-tw': '倒角細分段數（數值越高，邊緣高光過渡越圓潤平滑）。',
    ja: 'ベベルのセグメント分割数（値を上げると滑らかな丸みとハイライトになります）。',
    de: 'Anzahl der Bevel-Unterteilungen (höhere Werte erzeugen weichere abgerundete Kanten).',
    ko: '베벨 세그먼트 분할 수(값이 클수록 모서리 하이라이트가 더 부드러워집니다).',
    es: 'Número de segmentos del bisel (valores más altos crean bordes redondeados más suaves).',
    fr: 'Nombre de segments du biseau (plus élevé pour des arêtes arrondies plus douces).',
  },
  export_scale: {
    en: 'Export scale multiplier applied to the selected Figma frame (1x, 2x, or 3x).',
    zh: '导出选中 Figma 画板时使用的缩放倍率（支持 1x、2x 或 3x）。',
    'zh-tw': '匯出選取 Figma 畫框時使用的縮放倍率（支援 1x、2x 或 3x）。',
    ja: '選択した Figma フレームに適用する書き出し倍率（1x / 2x / 3x）。',
    de: 'Export-Skalierungsfaktor für den ausgewählten Figma-Frame (1x, 2x oder 3x).',
    ko: '선택한 Figma 프레임에 적용할 내보내기 배율(1x, 2x, 3x).',
    es: 'Factor de escala de exportación aplicado al marco seleccionado en Figma (1x, 2x o 3x).',
    fr: "Facteur d'échelle d'export appliqué au cadre Figma sélectionné (1x, 2x ou 3x).",
  },
  suppression_method: {
    en: 'Noise suppression algorithm (RNNoise for highest quality, Speex for lower CPU usage).',
    zh: '降噪算法选择（RNNoise 降噪效果最好，Speex 占用 CPU 更低）。',
    'zh-tw': '降噪演算法選擇（RNNoise 降噪品質最佳，Speex 的 CPU 佔用更低）。',
    ja: 'ノイズ抑制方式（高品質重視なら RNNoise、低 CPU 負荷なら Speex）。',
    de: 'Rauschunterdrückungs-Algorithmus (RNNoise für beste Qualität, Speex für geringere CPU-Last).',
    ko: '노이즈 억제 알고리즘(최고 음질은 RNNoise, 낮은 CPU 사용량은 Speex).',
    es: 'Algoritmo de supresión de ruido (RNNoise para mayor calidad, Speex para menor uso de CPU).',
    fr: 'Algorithme de suppression du bruit (RNNoise pour la meilleure qualité, Speex pour moins de CPU).',
  },
  scale_factor: {
    en: 'Target PNG export scale multiplier in Adobe Photoshop (1x, 2x, or 3x).',
    zh: 'Adobe Photoshop 导出透明 PNG 时的目标缩放倍率（1x、2x 或 3x）。',
    'zh-tw': 'Adobe Photoshop 匯出透明 PNG 時的目標縮放倍率（1x、2x 或 3x）。',
    ja: 'Adobe Photoshop の透過 PNG 書き出し倍率（1x / 2x / 3x）。',
    de: 'Ziel-Skalierungsfaktor für den transparenten PNG-Export in Adobe Photoshop (1x, 2x oder 3x).',
    ko: 'Adobe Photoshop 투명 PNG 내보내기 목표 배율(1x, 2x, 3x).',
    es: 'Factor de escala de exportación PNG en Adobe Photoshop (1x, 2x o 3x).',
    fr: "Facteur d'échelle d'export PNG dans Adobe Photoshop (1x, 2x ou 3x).",
  },
  snapshot_name: {
    en: 'Short alphanumeric snapshot identifier created in Proxmox VE before changes.',
    zh: '变更前在 Proxmox VE 中创建的简短字母数字快照标识名。',
    'zh-tw': '變更前在 Proxmox VE 中建立的簡短英數快照識別名稱。',
    ja: '変更前に Proxmox VE で作成する英数字の短いスナップショット識別名。',
    de: 'Kurzer alphanumerischer Snapshot-Bezeichner in Proxmox VE vor Änderungen.',
    ko: '변경 전 Proxmox VE에 생성할 짧은 영숫자 스냅샷 식별자.',
    es: 'Identificador corto alfanumérico de la instantánea creada en Proxmox VE antes de cambios.',
    fr: 'Court identifiant alphanumérique du cliché créé dans Proxmox VE avant modification.',
  },
};

export function getLocalizedSkillDetail(
  locale: SiteLocale,
  slug: string,
): LocalizedSkillDetailModel | null {
  const skill = loadSkillsCatalog().index.skills.find((item) => item.name === slug);
  if (!skill) {
    return null;
  }

  const localized = getLocalizedEntry(locale, slug);
  const fallbackLocalized = SKILLS_LOCALIZED.en?.[slug];
  const baseSteps = localized?.steps ?? fallbackLocalized?.steps ?? [];

  const steps: LocalizedSkillDetailStep[] = baseSteps.map((step, idx) => ({
    ...step,
    id: skill.stepMeta[idx]?.id ?? `step-${idx + 1}`,
    cueKind: skill.stepMeta[idx]?.cueKind ?? 'step_card',
  }));

  const parameters: SkillParameterInfo[] = skill.parameters.map((param) => ({
    ...param,
    description: PARAMETER_DESCRIPTIONS_I18N[param.name]?.[locale] ?? param.description,
  }));

  return {
    locale,
    name: skill.name,
    version: skill.version,
    license: skill.license,
    author: skill.author,
    os: skill.os,
    apps: skill.apps,
    execution_mode: skill.execution_mode,
    risk_ceiling: skill.risk_ceiling,
    has_scripts: skill.has_scripts,
    manifest_url: skill.manifest_url,
    manifest_sha256: skill.manifest_sha256,
    skill_sha256: skill.skill_sha256,
    manifestHref: `/skills/${skill.manifest_url}`,
    skillMdHref: `/skills/v1/packages/${skill.name}/${skill.version}/SKILL.md`,
    detailHref: getSkillDetailHref(locale, skill.name),
    category: skill.category,
    sourceKind: skill.sourceKind,
    title: localized?.title ?? skill.title,
    summary: localized?.summary ?? skill.summary,
    appLabel: localized?.appLabel ?? skill.apps.join(' · '),
    whenToUse: localized?.whenToUse ?? skill.description,
    triggerExample: localized?.triggerExample ?? '',
    compatibility: localized?.compatibility ?? skill.os.map((c) => SKILL_OS_LABELS[c] ?? c).join(', '),
    prerequisites: localized?.prerequisites ?? [],
    parameters,
    tags: skill.tags,
    steps,
    rawMarkdown: skill.rawMarkdown,
  };
}

export function getRelatedSkills(
  locale: SiteLocale,
  slug: string,
  limit = 3,
): LocalizedSkillCardItem[] {
  const skills = loadSkillsCatalog().index.skills;
  const current = skills.find((item) => item.name === slug);
  if (!current) {
    return skills.slice(0, limit).map((skill) => toCardItem(locale, skill));
  }

  const currentOs = new Set(current.os);
  return skills
    .filter((item) => item.name !== slug)
    .map((candidate) => {
      const sameCategory = candidate.category === current.category ? 1 : 0;
      const sharedOs = candidate.os.filter((osCode) => currentOs.has(osCode)).length;
      return { candidate, sameCategory, sharedOs };
    })
    .sort((a, b) => {
      if (b.sameCategory !== a.sameCategory) return b.sameCategory - a.sameCategory;
      if (b.sharedOs !== a.sharedOs) return b.sharedOs - a.sharedOs;
      return a.candidate.name.localeCompare(b.candidate.name);
    })
    .slice(0, limit)
    .map(({ candidate }) => toCardItem(locale, candidate));
}
