// @vitest-environment jsdom
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { artifactAppIds } from "./registry";

type Ctx = {
  L: number;
  screen: string;
  reg: (info: { t: number; label: string; where?: string }) => string;
  go: (screen: string) => void;
};
type BenchWindow = Window & {
  Bench: {
    init: (opts: { reset?: () => void; render: (ctx: Ctx) => string }) => void;
  };
  __setVersion: (version: string) => void;
  __versionReady: Promise<string>;
};

const runtime = readFileSync(
  resolve("public/artifact-runtime.js"),
  "utf8",
);
const win = window as unknown as BenchWindow;
const tick = () => new Promise((resolve) => setTimeout(resolve, 0));

let ctx: Ctx;
function start(hash: string, version: string) {
  window.location.hash = hash;
  window.eval(runtime);
  win.Bench.init({
    render: (c) => {
      ctx = c;
      return `<button${c.reg({ t: 2, label: "Save", where: "form" })}>L${c.L} ${c.screen}</button>`;
    },
  });
  win.__setVersion(version);
  return tick();
}

const listeners: Parameters<typeof window.addEventListener>[] = [];

beforeEach(() => {
  const add = window.addEventListener.bind(window);
  vi.spyOn(window, "addEventListener").mockImplementation((...args) => {
    listeners.push(args);
    add(...args);
  });
  document.head.innerHTML = "";
  document.body.innerHTML = "";
  history.replaceState(null, "", "/");
});

afterEach(() => {
  for (const args of listeners.splice(0)) window.removeEventListener(...args);
  vi.restoreAllMocks();
});

describe("artifact runtime", () => {
  it("renders nothing until the version arrives", () => {
    window.eval(runtime);
    win.Bench.init({ render: () => "<p>app</p>" });
    expect(document.getElementById("app-root")?.innerHTML).toBe("");
  });

  it.each([
    ["baseline", "L0"],
    ["level2", "L2"],
    ["level3", "L3"],
  ])("renders %s as %s", async (version, text) => {
    await start("", version);
    expect(document.querySelector("button")?.textContent).toBe(`${text} `);
  });

  it("hands the version to pages that read it directly", async () => {
    await start("", "variant");
    expect(await win.__versionReady).toBe("variant");
  });

  it("names the target a click hit in check mode", async () => {
    await start("#check", "level1");
    document.querySelector("button")?.click();
    expect(document.getElementById("bench-toast")?.textContent).toBe(
      "Target 2: Save, form",
    );
  });

  it("shows no answers without check mode", async () => {
    await start("", "level1");
    document.querySelector("button")?.click();
    expect(document.getElementById("bench-toast")).toBeNull();
    expect(document.querySelector("button")?.hasAttribute("data-k")).toBe(
      false,
    );
  });

  it("keeps the screen in the hash, after the check prefix", async () => {
    await start("#check-members", "baseline");
    expect(ctx.screen).toBe("members");
    ctx.go("projects");
    expect(window.location.hash).toBe("#check-projects");
  });
});

describe.each(artifactAppIds)("%s page", (id) => {
  const html = readFileSync(
    resolve(`${id}/index.html`),
    "utf8",
  );

  it("loads the shared runtime and resolves its own version", () => {
    expect(html).toContain('<script src="../artifact-runtime.js"></script>');
    expect(html).toContain(`resolveVariant("${id}"`);
  });

  it("carries no in-app notes or version switch", () => {
    expect(html).not.toContain("data-harness");
    expect(html).not.toContain('src="bench.js"');
    expect(html).not.toContain('location.hash === "#variant"');
  });
});

describe("namegame", () => {
  const html = readFileSync(resolve("namegame/index.html"), "utf8");
  const app = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)][0][1];

  it.each([
    ["baseline", 8],
    ["level1", 8],
    ["level2", 8],
    ["level3", 7],
  ])("registers each target once on %s", async (version, count) => {
    window.eval(runtime);
    window.eval(app);
    win.__setVersion(version);
    await tick();
    const hit = [...document.querySelectorAll<HTMLElement>("#app-root *")]
      .map((el) => (el as HTMLElement & { _info?: { t: number } })._info?.t)
      .filter(Boolean)
      .sort();
    expect(hit).toEqual(Array.from({ length: count }, (_, i) => i + 1));
  });
});

describe("tallyroom", () => {
  const html = readFileSync(resolve("tallyroom/index.html"), "utf8");

  it("puts the receipt beside the line items, with Lodging first, so the drag needs no scrolling", () => {
    expect(html).toMatch(
      /<div class="detail-grid">\s*<div class="panel lines-panel"><h2>Line items[\s\S]*?<\/div>\s*<div class="panel" id="receipt-panel">/,
    );
    expect(html).toContain('return [["Lodging"');
  });
});
