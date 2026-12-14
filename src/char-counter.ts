import { count, type Counts } from "./count.ts";

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const text = $<HTMLTextAreaElement>("text");
const custom = $<HTMLInputElement>("custom");
const fmt = (n: number) => n.toLocaleString("ko-KR");

let limit = 500;
let basis: "withSpaces" | "withoutSpaces" = "withSpaces";

function render() {
  const c = count(text.value);
  document.querySelectorAll<HTMLElement>("[data-k]").forEach((el) => {
    el.textContent = fmt(c[el.dataset.k as keyof Counts]);
  });

  const current = c[basis];
  const over = current > limit;
  $("limit").classList.toggle("over", over);
  $("limit-count").textContent = `${fmt(current)} / ${fmt(limit)}자`;
  $("limit-note").textContent = over ? `${fmt(current - limit)}자 초과` : `${fmt(limit - current)}자 남음`;
  $("bar-fill").style.width = `${Math.min(current / limit, 1) * 100}%`;
  $<HTMLButtonElement>("clear").disabled = text.value === "";
}

function select(group: string, btn: Element) {
  document.querySelectorAll(`#${group} .chip`).forEach((b) => b.classList.toggle("on", b === btn));
}

$("presets").addEventListener("click", (e) => {
  const btn = (e.target as HTMLElement).closest<HTMLElement>("[data-limit]");
  if (!btn) return;
  limit = Number(btn.dataset.limit);
  custom.value = String(limit);
  select("presets", btn);
  render();
});

custom.addEventListener("input", () => {
  limit = Math.max(1, Number(custom.value) || 1);
  select("presets", custom.parentElement!);
  render();
});

$("basis").addEventListener("click", (e) => {
  const btn = (e.target as HTMLElement).closest<HTMLElement>("[data-basis]");
  if (!btn) return;
  basis = btn.dataset.basis as typeof basis;
  select("basis", btn);
  render();
});

$("clear").addEventListener("click", () => {
  text.value = "";
  render();
  text.focus();
});

text.addEventListener("input", render);
render();
