import fs from 'node:fs';
import path from 'node:path';
import { load as parseYaml } from 'js-yaml';

const DATA_DIR = path.resolve(process.cwd(), 'src/data');

export function loadYaml<T>(filename: string): T {
  const filePath = path.join(DATA_DIR, filename);
  const raw = fs.readFileSync(filePath, 'utf-8');
  return parseYaml(raw) as T;
}

export interface Person {
  name: string;
  pillar: 'T' | 'I' | 'B';
  tag?: string;
  role: string;
  bio?: string;
  focus?: string;
  since?: number | null;
  orcid?: string;
  scholar?: string;
  linkedin?: string;
  email?: string;
  photo?: string | null;
}

export interface Alumni {
  name: string;
  role: string;
  pillar: 'T' | 'I' | 'B';
  years: string;
  now: string;
  url?: string;
}

export interface Collaborator {
  name: string;
  affiliation: string;
  url?: string;
}

export interface CollaboratorGroup {
  area: string;
  pillar: 'T' | 'I' | 'B';
  people: Collaborator[];
}

export interface PeopleData {
  directors: Person[];
  groups: { title: string; people: Person[] }[];
  collaborators?: CollaboratorGroup[];
  alumni: Alumni[];
}

export interface Publication {
  id: number;
  title: string;
  authors: string;
  venue: string;
  year: number;
  doi?: string;
  pmid?: string | number;
  pillar: 'Therapy' | 'Imaging';
  program?: string;
  topic?: string;
  lab_led?: boolean;
  featured?: boolean;
  note?: string;
}

export interface Patent {
  name: string;
  pillar: 'Therapy' | 'Imaging' | null;
  title: string;
  inventors: string;
  first_filed: number;
  offices: string[];
  filings: number;
  granted: { number: string; office: string; url: string }[];
}

export interface FundingAward {
  sponsor: string;
  mechanism: string;
  number: string;
  public_title: string;
  official_title: string;
  pillar: 'Therapy' | 'Imaging';
  program: string;
  status: string;
  start: string;
  end: string;
  reporter_url?: string;
  news_url?: string;
  news_label?: string;
}

export interface ProgramMedia {
  type: 'image' | 'video';
  src: string;
  poster?: string;
  light_bg?: boolean;
  max_height?: number;
  alt: string;
  caption: string;
  credit?: string;
  credit_url?: string;
  license?: string;
  license_url?: string;
}

export interface Program {
  id: string;
  num: string;
  pillar: 'Therapy' | 'Imaging';
  kicker: string;
  name: string;
  short: string;
  accent: string;
  tint?: string;
  chip?: string;
  chip_fg?: string;
  line: string;
  body: string;
  list_head: string;
  items: { kind: string; name: string; desc: string; href?: string }[];
  media: ProgramMedia[];
  papers: { title: string; venue: string; year: number; doi?: string; note?: string }[];
}

export interface ProgramsData {
  therapy: Program[];
  imaging: Program[];
}

export interface MilestoneSlide {
  src: string;
  alt: string;
  label: string;
}

export interface MilestoneVideo {
  src: string;
  poster?: string;
  label: string;
  alt: string;
  light_bg?: boolean;
}

export interface MilestoneCredit {
  label: string;
  url?: string;
}

export interface ImagingMilestone {
  kind: string;
  name: string;
  desc: string;
  slides?: MilestoneSlide[];
  video?: { src: string; poster?: string; alt: string; light_bg?: boolean };
  videos?: MilestoneVideo[];
  image?: { src: string; alt: string };
  credit?: string;
  credit_url?: string;
  credits?: MilestoneCredit[];
  license?: string;
  license_url?: string;
}

export interface ToolsData {
  devices: { kind: string; name: string; desc: string }[];
  shared_tools: { kind: string; name: string; desc: string }[];
  stories: {
    title: string;
    body: string;
    tags: string[];
    papers?: { cite: string; title: string; doi: string }[];
  }[];
  imaging_milestones: ImagingMilestone[];
  therapy_milestones: ImagingMilestone[];
  therapy_applications: { title: string; body: string; program: string; stage: string }[];
  pipeline: { program: string; sub: string; stage: string; pct: number }[];
  companies: { badge: string; name: string; desc: string; url?: string; url_label?: string }[];
}

export function formatAuthorsHtml(authors: string): string {
  const escaped = authors
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  return escaped.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
}

export function getInitials(name: string): string {
  return name
    .replace(/^(Dr\.|Prof\.)\s+/i, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('');
}
