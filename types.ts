
export interface KeyInfo {
  code: string;
  label: string;
  subLabel?: string;
  width?: number; // Relative width (1 = standard)
}

export interface KeyState {
  isPressed: boolean;
  lastPressedAt: number | null;
  count: number;
}

export interface HistoryEntry {
  id: string;
  code: string;
  key: string;
  timestamp: number;
}

export interface KeyboardLayoutRow {
  keys: KeyInfo[];
}
