import { describe, expect, it } from "vitest";
import {
  clearChecklistProgress,
  loadState,
  toggleItemChecked,
  __test__,
} from "./state.js";

function createMemoryStorage() {
  const store = new Map();
  return {
    getItem: (k) => (store.has(k) ? store.get(k) : null),
    setItem: (k, v) => store.set(k, String(v)),
  };
}

describe("state storage", () => {
  it("loadState returns defaults on empty storage", () => {
    const s = loadState(createMemoryStorage());
    expect(s).toEqual({ locale: "en", progress: {} });
  });

  it("toggleItemChecked toggles item", () => {
    const state = { locale: "en", progress: {} };
    const s1 = toggleItemChecked(state, "vacation", "item.takeWallet");
    expect(s1.progress.vacation.checked["item.takeWallet"]).toBe(true);

    const s2 = toggleItemChecked(s1, "vacation", "item.takeWallet");
    expect(s2.progress.vacation.checked["item.takeWallet"]).toBe(false);
  });

  it("clearChecklistProgress clears checked map", () => {
    const state = {
      locale: "en",
      progress: { vacation: { checked: { "item.takeWallet": true } } },
    };

    const cleared = clearChecklistProgress(state, "vacation");
    expect(cleared.progress.vacation.checked).toEqual({});
  });

  it("uses stable storage key", () => {
    expect(__test__.STORAGE_KEY).toBe("easy-checklists:v1");
  });
});
