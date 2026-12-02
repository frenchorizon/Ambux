import { allowResume, writeLocal } from "../lib/browserStore";
import { MISSION_DATE, MISSION_ISO } from "./types";
import type { GameState } from "./types";
import { loadWorkspace } from "./workspace";

const KEY = "ambux-drafts-v1";
const MAX_VERSIONS = 10;

export interface DraftSnapshot {
  schema: 1;
  version: number;
  savedAt: string;
  missionDate: string;
  missionIso?: string;
  seed: number;
  density: GameState["density"];
  ambCount: number;
  vslCount: number;
  locations: GameState["locations"];
  patients: GameState["patients"];
  crews: GameState["crews"];
  transports: GameState["transports"];
  blocks: GameState["blocks"];
  rules: GameState["rules"];
  vehicles: GameState["vehicles"];
  staff: GameState["staff"];
  tomorrowItems: GameState["tomorrowItems"];
  tomorrowTransports: GameState["tomorrowTransports"];
  stats: GameState["stats"];
  calls: GameState["calls"];
  lomaco: GameState["lomaco"];
  /** Présent seulement pour un brouillon écrit en mode entreprise. */
  origin?: "entreprise";
  dayNote?: GameState["dayNote"];
}

export interface DraftSummary {
  version: number;
  savedAt: string;
  courses: number;
  missionDate: string;
}

function fingerprint(state: GameState): string {
  const transports = Array.isArray(state.transports) ? state.transports : [];
  const crews = Array.isArray(state.crews) ? state.crews : [];
  const blocks = Array.isArray(state.blocks) ? state.blocks : [];
  const patients = Array.isArray(state.patients) ? state.patients : [];
  const vehicles = Array.isArray(state.vehicles) ? state.vehicles : [];
  return JSON.stringify({
    t: transports.map((transport) => [
      transport.id,
      transport.crewId ?? "",
      transport.departMin ?? "",
      transport.appointmentMin ?? "",
      transport.cancelled,
      transport.pickupId,
      transport.dropoffId,
      transport.posture,
      transport.centerArriveMin ?? "",
      transport.stayMin ?? "",
      transport.pinned ? 1 : 0,
    ]),
    d: state.missionIso,
    c: crews.map((crew) => [
      crew.id,
      crew.shiftStart,
      crew.shiftEnd,
      crew.dea,
      crew.plate,
      crew.driverId ?? "",
      crew.mateId ?? "",
      crew.tag ?? "",
    ]),
    b: blocks.map((block) => [block.id, block.startMin, block.endMin, block.crewId]),
    r: state.rules,
    p: patients.map((patient) => [
      patient.id,
      patient.lastName,
      patient.firstName,
      patient.addressId,
      patient.mobility ?? "",
    ]),
    v: vehicles.map((vehicle) => [vehicle.id, vehicle.plate, vehicle.active]),
  });
}

function readAll(): DraftSnapshot[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as DraftSnapshot[];
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((item) => item && item.schema === 1 && Array.isArray(item.transports));
  } catch {
    return [];
  }
}

function writeAll(drafts: DraftSnapshot[]): boolean {
  return writeLocal(KEY, JSON.stringify(drafts));
}

export function listDrafts(): DraftSummary[] {
  return readAll()
    .slice()
    .sort((a, b) => b.version - a.version)
    .map((draft) => ({
      version: draft.version,
      savedAt: draft.savedAt,
      courses: draft.transports.filter((transport) => !transport.cancelled).length,
      missionDate: draft.missionDate,
    }));
}

export function loadDraft(version: number): DraftSnapshot | null {
  return readAll().find((draft) => draft.version === version) ?? null;
}

export function latestRelevantDraft(): DraftSnapshot | null {
  const mode = loadWorkspace()?.mode;
  if (!mode) return null;
  const found = readAll().filter((draft) =>
    mode === "entreprise" ? draft.origin === "entreprise" : draft.origin !== "entreprise",
  );
  if (!found.length) return null;
  return found.reduce((best, draft) => (draft.version > best.version ? draft : best));
}

export function saveDraft(state: GameState): number | null {
  if (state.phase === "briefing" || typeof localStorage === "undefined") return null;
  allowResume();
  const drafts = readAll().sort((a, b) => a.version - b.version);
  const latest = drafts[drafts.length - 1];
  const finger = fingerprint(state);
  const origin = loadWorkspace()?.mode === "entreprise" ? ("entreprise" as const) : undefined;
  if (latest && fingerprint(snapshotToState(latest)) === finger && latest.origin === origin) return latest.version;
  const version = (latest?.version ?? 0) + 1;
  const next: DraftSnapshot = {
    schema: 1,
    version,
    savedAt: new Date().toISOString(),
    missionDate: state.missionLabel || MISSION_DATE,
    missionIso: state.missionIso || MISSION_ISO,
    seed: state.seed,
    density: state.density,
    ambCount: state.ambCount,
    vslCount: state.vslCount,
    locations: state.locations,
    patients: state.patients,
    crews: state.crews,
    transports: state.transports,
    blocks: state.blocks,
    rules: state.rules,
    vehicles: state.vehicles,
    staff: state.staff,
    tomorrowItems: state.tomorrowItems,
    tomorrowTransports: state.tomorrowTransports,
    stats: state.stats,
    calls: state.calls,
    lomaco: state.lomaco,
    ...(origin ? { origin } : {}),
    dayNote: state.dayNote,
  };
  const kept = [...drafts, next].slice(-MAX_VERSIONS);
  if (!writeAll(kept)) return null;
  return version;
}

function snapshotToState(snapshot: DraftSnapshot): GameState {
  return snapshot as unknown as GameState;
}
