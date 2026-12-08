import { describe, expect, it } from "vitest";
import {
  appIds,
  apps,
  artifactAppIds,
  artifactApps,
  isAppId,
  soloApps,
  switchIds,
  variantsOf,
} from "./registry";

describe("artifact apps", () => {
  it("lists every artifact app id once, in order, after the React apps", () => {
    expect(artifactApps.map((app) => app.id)).toEqual([...artifactAppIds]);
    expect(switchIds).toEqual([...appIds, ...artifactAppIds]);
  });

  it.each(artifactApps)("$id has a note cell for every version", (app) => {
    expect(app.versions[0].value).toBe("baseline");
    expect(app.steps.length).toBeGreaterThan(0);
    for (const row of app.rows) {
      expect(row.by).toHaveLength(app.versions.length);
    }
  });
});

describe("solo apps", () => {
  it("keeps single-version apps out of the shared switches", () => {
    expect(soloApps.map((app) => app.id)).toEqual(["emberline"]);
    for (const app of soloApps) expect(switchIds).not.toContain(app.id);
  });
});

describe("variantsOf", () => {
  it("gives React apps a baseline and a variant", () => {
    expect(variantsOf("plano")).toEqual(["baseline", "variant"]);
  });

  it("gives level apps an original and three levels", () => {
    expect(variantsOf("idtrap")).toEqual([
      "baseline",
      "level1",
      "level2",
      "level3",
    ]);
  });

  it("gives switch apps a baseline and a variant", () => {
    expect(variantsOf("harbor")).toEqual(["baseline", "variant"]);
  });
});

describe("registry", () => {
  it("covers every change type from 1 to 63 exactly once", () => {
    const items = apps
      .flatMap((app) => app.changes.map((change) => change.item))
      .sort((a, b) => a - b);
    expect(items).toEqual(Array.from({ length: 63 }, (_, i) => i + 1));
  });

  it("lists every app id once, in order", () => {
    expect(apps.map((app) => app.id)).toEqual([...appIds]);
  });

  it("recognizes app ids", () => {
    expect(isAppId("plano")).toBe(true);
    expect(isAppId("northbeam")).toBe(false);
  });
});
