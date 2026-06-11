import type { BoardData, BoardMeta, Camera } from "./types";
import { uid } from "./utils";

const INDEX_KEY = "whiteboard.index.v1";
const BOARD_PREFIX = "whiteboard.board.v1.";
const CAMERA_PREFIX = "whiteboard.camera.v1.";

function read<T>(key: string): T | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

function write(key: string, value: unknown): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Quota exceeded or storage unavailable; nothing else we can do.
  }
}

export function listBoards(): BoardMeta[] {
  const metas = read<BoardMeta[]>(INDEX_KEY) ?? [];
  return [...metas].sort((a, b) => b.updatedAt - a.updatedAt);
}

function writeIndex(metas: BoardMeta[]): void {
  write(INDEX_KEY, metas);
}

export function loadBoard(id: string): BoardData | null {
  return read<BoardData>(BOARD_PREFIX + id);
}

export function saveBoard(board: BoardData): void {
  write(BOARD_PREFIX + board.id, board);
  const metas = listBoards().filter((m) => m.id !== board.id);
  metas.push({
    id: board.id,
    name: board.name,
    createdAt: board.createdAt,
    updatedAt: board.updatedAt,
  });
  writeIndex(metas);
}

export function createBoard(name: string): BoardData {
  const now = Date.now();
  const board: BoardData = {
    id: uid(),
    name,
    createdAt: now,
    updatedAt: now,
    items: [],
  };
  saveBoard(board);
  return board;
}

export function renameBoard(id: string, name: string): void {
  const board = loadBoard(id);
  if (!board) return;
  board.name = name;
  board.updatedAt = Date.now();
  saveBoard(board);
}

export function deleteBoard(id: string): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(BOARD_PREFIX + id);
    window.localStorage.removeItem(CAMERA_PREFIX + id);
  } catch {
    // ignore
  }
  writeIndex(listBoards().filter((m) => m.id !== id));
}

export function loadCamera(id: string): Camera | null {
  return read<Camera>(CAMERA_PREFIX + id);
}

export function saveCamera(id: string, camera: Camera): void {
  write(CAMERA_PREFIX + id, camera);
}
