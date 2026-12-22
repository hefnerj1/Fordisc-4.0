const VIEW_MODE_LABELS = {
  standard: 'Standard',
  high_contrast: 'Midnight',
  color_vision: 'Spectrum',
  low_vision: 'Charcoal'
} as const;

export type ViewMode = keyof typeof VIEW_MODE_LABELS;

export const VIEW_MODE_STORAGE_KEY = 'fd4.view_mode';

export function isViewMode(value: unknown): value is ViewMode {
  return typeof value === 'string' && Object.prototype.hasOwnProperty.call(VIEW_MODE_LABELS, value);
}

export function isDarkViewMode(mode: ViewMode) {
  return mode === 'high_contrast' || mode === 'low_vision';
}

export function viewModeLabel(mode: ViewMode) {
  return VIEW_MODE_LABELS[mode];
}

export function readStoredViewMode(): ViewMode {
  try {
    const stored = window.localStorage.getItem(VIEW_MODE_STORAGE_KEY);
    return isViewMode(stored) ? stored : 'standard';
  } catch {
    return 'standard';
  }
}

export function persistViewMode(mode: ViewMode) {
  try {
    window.localStorage.setItem(VIEW_MODE_STORAGE_KEY, mode);
  } catch {
    // Storage may be disabled; the active session still uses the selected mode.
  }
}

export function applyViewModeToDocument(mode: ViewMode) {
  document.documentElement.dataset.fd4ViewMode = mode;
  document.documentElement.style.colorScheme = isDarkViewMode(mode) ? 'dark' : 'light';
}
