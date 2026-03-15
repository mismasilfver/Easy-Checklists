const STORAGE_KEY = "easy-checklists:v1";

export function loadState(storage = window.localStorage) {
  try {
    const raw = storage.getItem(STORAGE_KEY);
    if (!raw) {
      return { locale: "en", progress: {} };
    }
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") {
      return { locale: "en", progress: {} };
    }
    return {
      locale: typeof parsed.locale === "string" ? parsed.locale : "en",
      progress: parsed.progress && typeof parsed.progress === "object" ? parsed.progress : {},
    };
  } catch {
    return { locale: "en", progress: {} };
  }
}

export function saveState(state, storage = window.localStorage) {
  storage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function toggleItemChecked(state, checklistId, itemKey) {
  const progress = state.progress ?? {};
  const checklistProgress = progress[checklistId] ?? { checked: {} };
  const checked = { ...(checklistProgress.checked ?? {}) };

  checked[itemKey] = !checked[itemKey];

  return {
    ...state,
    progress: {
      ...progress,
      [checklistId]: {
        ...checklistProgress,
        checked,
      },
    },
  };
}

export function clearChecklistProgress(state, checklistId) {
  const progress = state.progress ?? {};
  const existing = progress[checklistId];
  if (!existing) {
    return state;
  }

  return {
    ...state,
    progress: {
      ...progress,
      [checklistId]: { ...existing, checked: {} },
    },
  };
}

export const __test__ = { STORAGE_KEY };
