// ─── Core Types ───────────────────────────────────────────────
export type Vec3 = [number, number, number];

// ─── Build Instructions ───────────────────────────────────────
export type BuildInstruction =
  | BoxInstruction
  | CylinderInstruction
  | SphereInstruction
  | FillInstruction
  | PlaceInstruction
  | ReplaceInstruction
  | LineInstruction
  | DomeInstruction
  | WallsInstruction
  | FloorInstruction;

export interface BoxInstruction {
  id: string;
  op: 'box';
  min: Vec3;
  max: Vec3;
  block: string;
  label?: string;
}

export interface CylinderInstruction {
  id: string;
  op: 'cylinder';
  center: Vec3;
  radius: number;
  height: number;
  block: string;
  axis?: 'x' | 'y' | 'z';
  label?: string;
}

export interface SphereInstruction {
  id: string;
  op: 'sphere';
  center: Vec3;
  radius: number;
  block: string;
  label?: string;
}

export interface FillInstruction {
  id: string;
  op: 'fill';
  positions: Vec3[];
  block: string;
  label?: string;
}

export interface PlaceInstruction {
  id: string;
  op: 'place';
  position: Vec3;
  block: string;
  label?: string;
}

export interface ReplaceInstruction {
  id: string;
  op: 'replace';
  target: string;
  replacement: string;
  label?: string;
}

export interface LineInstruction {
  id: string;
  op: 'line';
  from: Vec3;
  to: Vec3;
  block: string;
  label?: string;
}

export interface DomeInstruction {
  id: string;
  op: 'dome';
  center: Vec3;
  radius: number;
  block: string;
  label?: string;
}

export interface WallsInstruction {
  id: string;
  op: 'walls';
  min: Vec3;
  max: Vec3;
  block: string;
  thickness?: number;
  label?: string;
}

export interface FloorInstruction {
  id: string;
  op: 'floor';
  min: Vec3;
  max: Vec3;
  block: string;
  label?: string;
}

// ─── Project File ─────────────────────────────────────────────
export interface ProjectFile {
  meta: {
    name: string;
    created: number;
    version: string;
  };
  settings: {
    palette: string;
    dimensions: Vec3;
  };
  instructions: BuildInstruction[];
}

// ─── Chat Types ───────────────────────────────────────────────
export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  timestamp: number;
  imageData?: string;           // base64 data URL for attached images
  parsedInstructions?: BuildInstruction[];
}

// ─── Block Palette ────────────────────────────────────────────
export interface BlockDefinition {
  id: string;
  name: string;
  color: string;       // hex color for the block face
  topColor?: string;   // optional different top face color (e.g. grass)
  category: string;
}

// ─── ArchitectAPI (sent to LLM as reference) ──────────────────
export const ARCHITECT_API_SCHEMA = `
type Vec3 = [number, number, number]; // [x, y, z]

type BuildInstruction =
  | { id: string; op: "box"; min: Vec3; max: Vec3; block: string; label?: string }
  | { id: string; op: "walls"; min: Vec3; max: Vec3; block: string; thickness?: number; label?: string }
  | { id: string; op: "floor"; min: Vec3; max: Vec3; block: string; label?: string }
  | { id: string; op: "cylinder"; center: Vec3; radius: number; height: number; block: string; axis?: "x"|"y"|"z"; label?: string }
  | { id: string; op: "sphere"; center: Vec3; radius: number; block: string; label?: string }
  | { id: string; op: "dome"; center: Vec3; radius: number; block: string; label?: string }
  | { id: string; op: "line"; from: Vec3; to: Vec3; block: string; label?: string }
  | { id: string; op: "fill"; positions: Vec3[]; block: string; label?: string }
  | { id: string; op: "place"; position: Vec3; block: string; label?: string }
  | { id: string; op: "replace"; target: string; replacement: string; label?: string };
`;
