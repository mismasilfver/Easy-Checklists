function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);

  for (const [k, v] of Object.entries(attrs)) {
    if (k === "class") {
      node.className = v;
      continue;
    }
    if (k.startsWith("on") && typeof v === "function") {
      node.addEventListener(k.slice(2).toLowerCase(), v);
      continue;
    }
    if (v === false || v == null) {
      continue;
    }
    node.setAttribute(k, String(v));
  }

  for (const child of children) {
    if (child == null) continue;
    if (typeof child === "string") {
      node.appendChild(document.createTextNode(child));
      continue;
    }
    node.appendChild(child);
  }

  return node;
}

function checkbox(checked) {
  return el("div", { class: `checkbox ${checked ? "checked" : ""}`, "aria-hidden": "true" }, [
    checked ? "✓" : null,
  ]);
}

export function renderHomeScreen({
  t,
  checklists,
  locale,
  locales,
  onSelectChecklist,
  onChangeLocale,
}) {
  const container = el("div", { class: "container" }, []);

  container.append(
    el("div", { class: "card" }, [
      el("div", { class: "header" }, [
        el("div", {}, []),
        el("h1", { class: "title" }, [t("app.title")]),
        el("div", {}, []),
      ]),
      el("p", { class: "subtitle" }, [t("app.chooseChecklist")]),
    ])
  );

  const selectEl = el("select", { class: "select", "aria-label": t("app.chooseChecklist") });
  selectEl.append(el("option", { value: "" }, ["-"]));
  for (const [id, checklist] of Object.entries(checklists)) {
    selectEl.append(el("option", { value: id }, [t(checklist.titleKey)]));
  }
  selectEl.addEventListener("change", () => {
    const id = selectEl.value;
    if (id) onSelectChecklist(id);
  });

  const localeSelect = el("select", { class: "select", "aria-label": t("app.language") });
  for (const l of locales) {
    localeSelect.append(el("option", { value: l, selected: l === locale }, [l.toUpperCase()]));
  }
  localeSelect.addEventListener("change", () => onChangeLocale(localeSelect.value));

  container.append(
    el("div", { class: "card" }, [
      selectEl,
      el("div", { style: "height: 12px" }, []),
      localeSelect,
    ])
  );

  container.append(el("p", { class: "footer-note" }, ["Progress is saved on this device."]));

  return container;
}

export function renderChecklistScreen({
  t,
  checklistId,
  checklist,
  progress,
  onHome,
  onToggle,
  onClear,
}) {
  const container = el("div", { class: "container" }, []);

  const title = t(checklist.titleKey);

  container.append(
    el("div", { class: "card" }, [
      el("div", { class: "toolbar" }, [
        el(
          "button",
          { class: "btn btn-primary", type: "button", onClick: onHome, "aria-label": "Home" },
          ["🏠", "Home"]
        ),
        el(
          "button",
          {
            class: "btn btn-danger btn-icon",
            type: "button",
            onClick: onClear,
            "aria-label": "Clear all",
            title: "Clear all",
          },
          ["🗑️"]
        ),
      ]),
      el("h1", { class: "title", style: "margin-top: 10px" }, [title]),
    ])
  );

  const list = el("div", { class: "list" }, []);

  for (const entry of checklist.content) {
    if (entry.type === "section") {
      list.append(el("div", { class: "section" }, [t(entry.key)]));
      continue;
    }

    const isDone = !!progress.checked?.[entry.key];
    const row = el(
      "button",
      {
        class: `item ${isDone ? "item-done" : ""}`,
        type: "button",
        onClick: () => onToggle(entry.key),
        "aria-pressed": isDone,
      },
      [
        el("div", { class: "item-label" }, [t(entry.key)]),
        checkbox(isDone),
      ]
    );

    list.append(row);
  }

  container.append(el("div", { class: "card" }, [list]));

  return container;
}
