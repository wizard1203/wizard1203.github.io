(() => {
  const root = document.getElementById("case-finder");
  if (!root) return;
  const zh = document.documentElement.lang.startsWith("zh");
  const text = (cn, en) => (zh ? cn : en);
  const cases = Array.from(document.querySelectorAll('d-article h4[id^="case-"]'), (heading) => {
    const intro = heading.nextElementSibling;
    const body = intro.nextElementSibling;
    return {
      id: heading.id,
      label: heading.textContent.trim(),
      owner: intro.querySelector("strong").textContent.trim(),
      searchable: [heading, intro, body]
        .map((n) => n.textContent)
        .join(" ")
        .toLowerCase(),
    };
  });
  if (cases.length !== 60) return;
  function add(parent, tag, title) {
    const obj = document.createElement(tag);
    if (title) obj.textContent = title;
    parent.append(obj);
    return obj;
  }
  add(root, "strong", text("查找案例", "Find a case"));
  const form = add(root, "form");
  const input = add(form, "input");
  input.type = "search";
  input.placeholder = text("编号、问题或 Skill 名", "Number, symptom or skill");
  input.setAttribute("aria-label", input.placeholder);
  const select = add(form, "select");
  select.setAttribute("aria-label", text("责任层", "Responsibility"));
  select.add(new Option(text("全部责任层", "All interventions"), ""));
  new Set(cases.map((c) => c.owner)).forEach((label) => select.add(new Option(label, label)));
  add(form, "button", text("清空", "Clear")).type = "reset";
  const out = add(root, "output");
  out.setAttribute("aria-live", "polite");
  const links = add(root, "div");
  links.className = "found-links";
  function update() {
    const q = input.value.trim().toLowerCase();
    const filter = select.value;
    const matches = cases.filter(
      (c) =>
        (!filter || filter === c.owner) &&
        (/^\d{1,2}$/.test(q) ? c.id === "case-" + q.padStart(2, "0") : q.split(/\s+/).every((s) => c.searchable.includes(s)))
    );
    links.replaceChildren();
    out.textContent =
      q || filter
        ? text("匹配 " + matches.length + " / 60 项", matches.length + " of 60 cases")
        : text("例如输入 39、旧稿或 break-loop。", "Try 39, receipt or break-loop.");
    if (q || filter) for (const c of matches) add(links, "a", c.label).href = "#" + c.id;
  }
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (links.childElementCount === 1) links.firstElementChild.click();
  });
  form.addEventListener("reset", () => setTimeout(update, 0));
  input.addEventListener("input", update);
  select.addEventListener("change", update);
  update();
  root.hidden = false;
})();
