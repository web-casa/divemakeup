import type { ComponentType, SVGProps } from 'react';
import type { IconProps } from '@solar-icons/react';

import { ArrowRightUpIcon } from '@solar-icons/react/bold-duotone/arrow-right-up';
import { ArrowRightIcon } from '@solar-icons/react/bold-duotone/arrow-right';
import { ArrowLeftIcon } from '@solar-icons/react/bold-duotone/arrow-left';
import { AltArrowDownIcon } from '@solar-icons/react/bold-duotone/alt-arrow-down';
import { DownloadMinimalisticIcon } from '@solar-icons/react/bold-duotone/download-minimalistic';
import { BookBookmarkIcon } from '@solar-icons/react/bold-duotone/book-bookmark';
import { CpuBoltIcon } from '@solar-icons/react/bold-duotone/cpu-bolt';
import { ShieldCheckIcon } from '@solar-icons/react/bold-duotone/shield-check';
import { ShieldKeyholeIcon } from '@solar-icons/react/bold-duotone/shield-keyhole';
import { LockKeyholeIcon } from '@solar-icons/react/bold-duotone/lock-keyhole';
import { HandStarsIcon } from '@solar-icons/react/bold-duotone/hand-stars';
import { PlugCircleIcon } from '@solar-icons/react/bold-duotone/plug-circle';
import { EyeScanIcon } from '@solar-icons/react/bold-duotone/eye-scan';
import { Microphone3Icon } from '@solar-icons/react/bold-duotone/microphone-3';
import { StopCircleIcon } from '@solar-icons/react/bold-duotone/stop-circle';
import { PlayCircleIcon } from '@solar-icons/react/bold-duotone/play-circle';
import { CursorClickIcon } from '@solar-icons/react/bold-duotone/cursor-click';
import { CursorSquareIcon } from '@solar-icons/react/bold-duotone/cursor-square';
import { ProgrammingIcon } from '@solar-icons/react/bold-duotone/programming';
import { CodeSquareIcon } from '@solar-icons/react/bold-duotone/code-square';
import { CodeFileIcon } from '@solar-icons/react/bold-duotone/code-file';
import { LaptopMinimalisticIcon } from '@solar-icons/react/bold-duotone/laptop-minimalistic';
import { MonitorIcon } from '@solar-icons/react/bold-duotone/monitor';
import { ServerSquareIcon } from '@solar-icons/react/bold-duotone/server-square';
import { DevicesIcon } from '@solar-icons/react/bold-duotone/devices';
import { VerifiedCheckIcon } from '@solar-icons/react/bold-duotone/verified-check';
import { CheckCircleIcon } from '@solar-icons/react/bold-duotone/check-circle';
import { LayersMinimalisticIcon } from '@solar-icons/react/bold-duotone/layers-minimalistic';
import { DatabaseIcon } from '@solar-icons/react/bold-duotone/database';
import { FolderSecurityIcon } from '@solar-icons/react/bold-duotone/folder-security';
import { DocumentTextIcon } from '@solar-icons/react/bold-duotone/document-text';
import { Rocket2Icon } from '@solar-icons/react/bold-duotone/rocket-2';
import { SettingsMinimalisticIcon } from '@solar-icons/react/bold-duotone/settings-minimalistic';
import { BoltCircleIcon } from '@solar-icons/react/bold-duotone/bolt-circle';
import { BugMinimalisticIcon } from '@solar-icons/react/bold-duotone/bug-minimalistic';
import { JusticeScaleIcon } from '@solar-icons/react/bold-duotone/justice-scale';
import { GitBranchIcon } from '@solar-icons/react/bold-duotone/git-branch';
import { Sun2Icon } from '@solar-icons/react/bold-duotone/sun-2';
import { MoonStarsIcon } from '@solar-icons/react/bold-duotone/moon-stars';
import { GlobalIcon } from '@solar-icons/react/bold-duotone/global';
import { HamburgerMenuIcon } from '@solar-icons/react/bold-duotone/hamburger-menu';
import { CloseCircleIcon } from '@solar-icons/react/bold-duotone/close-circle';
import { CommandIcon } from '@solar-icons/react/bold-duotone/command';
import { CopyIcon } from '@solar-icons/react/bold-duotone/copy';
import { CopyCheckIcon } from '@solar-icons/react/bold-duotone/copy-check';
import { KeyboardOffIcon } from '@solar-icons/react/bold-duotone/keyboard-off';
import { Widget5Icon } from '@solar-icons/react/bold-duotone/widget-5';
import { StarsMinimalisticIcon } from '@solar-icons/react/bold-duotone/stars-minimalistic';
import { MagnifierIcon } from '@solar-icons/react/bold-duotone/magnifier';

export {
  ArrowRightUpIcon,
  ArrowRightIcon,
  ArrowLeftIcon,
  AltArrowDownIcon,
  DownloadMinimalisticIcon,
  BookBookmarkIcon,
  CpuBoltIcon,
  ShieldCheckIcon,
  ShieldKeyholeIcon,
  LockKeyholeIcon,
  HandStarsIcon,
  PlugCircleIcon,
  EyeScanIcon,
  Microphone3Icon,
  StopCircleIcon,
  PlayCircleIcon,
  CursorClickIcon,
  CursorSquareIcon,
  ProgrammingIcon,
  CodeSquareIcon,
  CodeFileIcon,
  LaptopMinimalisticIcon,
  MonitorIcon,
  ServerSquareIcon,
  DevicesIcon,
  VerifiedCheckIcon,
  CheckCircleIcon,
  LayersMinimalisticIcon,
  DatabaseIcon,
  FolderSecurityIcon,
  DocumentTextIcon,
  Rocket2Icon,
  SettingsMinimalisticIcon,
  BoltCircleIcon,
  BugMinimalisticIcon,
  JusticeScaleIcon,
  GitBranchIcon,
  Sun2Icon,
  MoonStarsIcon,
  GlobalIcon,
  HamburgerMenuIcon,
  CloseCircleIcon,
  CommandIcon,
  CopyIcon,
  CopyCheckIcon,
  KeyboardOffIcon,
  Widget5Icon,
  StarsMinimalisticIcon,
  MagnifierIcon,
};

type SolarIconComponent = ComponentType<IconProps & SVGProps<SVGSVGElement>>;

export const docIconRegistry: Record<string, SolarIconComponent> = {
  book: BookBookmarkIcon,
  scale: JusticeScaleIcon,
  download: DownloadMinimalisticIcon,
  rocket: Rocket2Icon,
  settings: SettingsMinimalisticIcon,
  eye: EyeScanIcon,
  shield: ShieldCheckIcon,
  cpu: CpuBoltIcon,
  lock: LockKeyholeIcon,
  plug: PlugCircleIcon,
  widget: Widget5Icon,
  database: DatabaseIcon,
  terminal: ProgrammingIcon,
  code: CodeFileIcon,
  layers: LayersMinimalisticIcon,
  document: DocumentTextIcon,
  bug: BugMinimalisticIcon,
  verified: VerifiedCheckIcon,
  keyhole: ShieldKeyholeIcon,
  hand: HandStarsIcon,
  bolt: BoltCircleIcon,
  git: GitBranchIcon,
  folder: FolderSecurityIcon,
};

export function resolveDocIcon(iconName?: string) {
  if (!iconName) return undefined;
  const Icon = docIconRegistry[iconName];
  if (!Icon) return undefined;
  return <Icon size={17} className="shrink-0" />;
}
