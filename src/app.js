import { CHECKLISTS } from "./data/checklists.js";
import { createTranslator, DEFAULT_LOCALE, LOCALES } from "./i18n/i18n.js";
import {
  clearChecklistProgress,
  loadState,
  saveState,
  toggleItemChecked,
} from "./storage/state.js";
import { renderChecklistScreen, renderHomeScreen } from "./ui/render.js";

const appEl = document.getElementById("app");

function parseRoute() {
  const url = new URL(window.location.href);
  const checklistId = url.searchParams.get("checklist");
  return {
    checklistId,
  };
}

function navigateToHome() {
  const url = new URL(window.location.href);
  url.searchParams.delete("checklist");
  window.history.pushState({}, "", url);
  rerender();
}

function navigateToChecklist(checklistId) {
  const url = new URL(window.location.href);
  url.searchParams.set("checklist", checklistId);
  window.history.pushState({}, "", url);
  rerender();
}

function rerender() {
  const state = loadState();
  const t = createTranslator(state.locale ?? DEFAULT_LOCALE);

  const { checklistId } = parseRoute();
  appEl.innerHTML = "";

  if (!checklistId) {
    appEl.append(
      renderHomeScreen({
        t,
        checklists: CHECKLISTS,
        locale: state.locale ?? DEFAULT_LOCALE,
        locales: LOCALES,
        onSelectChecklist: navigateToChecklist,
        onChangeLocale: (locale) => {
          saveState({ ...state, locale });
          rerender();
        },
      })
    );
    return;
  }

  const checklist = CHECKLISTS[checklistId];
  if (!checklist) {
    navigateToHome();
    return;
  }

  const progress = state.progress?.[checklistId] ?? { checked: {} };

  appEl.append(
    renderChecklistScreen({
      t,
      checklistId,
      checklist,
      progress,
      onHome: navigateToHome,
      onToggle: (itemKey) => {
        const next = toggleItemChecked(state, checklistId, itemKey);
        saveState(next);
        rerender();
      },
      onClear: () => {
        const next = clearChecklistProgress(state, checklistId);
        saveState(next);
        rerender();
      },
    })
  );
}

window.addEventListener("popstate", () => rerender());

// Initial render
rerender();
