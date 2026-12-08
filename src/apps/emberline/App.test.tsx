// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import App from "./App";

beforeEach(() => {
  HTMLDialogElement.prototype.showModal = function () {
    this.open = true;
  };
  HTMLDialogElement.prototype.close = function () {
    this.open = false;
  };
  window.location.hash = "";
});
afterEach(cleanup);

const click = (name: string | RegExp, role = "button") =>
  fireEvent.click(screen.getByRole(role, { name }));
const firstCells = () =>
  screen.getAllByTestId("row-name").map((cell) => cell.textContent);

describe("emberline", () => {
  it("opens the conversion timing drawer from Pulse", () => {
    render(<App />);
    click(/your new customers convert quickly/i);
    const drawer = screen.getByRole("dialog", { name: "Customer Conversion Timing" });
    expect(within(drawer).getByText("More than 180 days")).toBeTruthy();
  });

  it("drills from channels to campaigns to ad sets", () => {
    render(<App />);
    click("Attribution Report");
    expect(firstCells()).toContain("Meta Ads");
    click(/^Campaigns/);
    expect(firstCells()).toContain("NRC_Purchase - Prospecting");
    fireEvent.click(screen.getByRole("checkbox", { name: "Select ADV+ - Purchase - Main" }));
    click(/^Ad Sets/);
    expect(firstCells()).toEqual(["TOF", "MOF", "BOF"]);
  });

  it("changes the numbers with the date range", () => {
    render(<App />);
    click("Attribution Report");
    click(/^Ad Sets/);
    for (const range of ["Oct 1 – Oct 7, 2026", "Oct 1 – Oct 31, 2026", "Quarter to Date"]) {
      const before = screen.getByRole("table").textContent;
      click("Date range");
      click(range, "menuitem");
      expect(screen.getByRole("table").textContent).not.toBe(before);
    }
  });

  it("shows the pacing graph behind a predicted number", () => {
    render(<App />);
    click("Attribution Report");
    expect(screen.queryByRole("tooltip")).toBeNull();
    fireEvent.mouseEnter(screen.getAllByTestId("predicted")[0]);
    expect(screen.getByRole("tooltip").textContent).toContain("Pacing");
  });

  it("filters questions and saves a scheduled analysis", () => {
    render(<App />);
    click("Analyst");
    click(/^Scale Profitably/i);
    expect(screen.queryByText(/burning budget/)).toBeNull();
    click("Schedule Analysis");
    const modal = screen.getByRole("dialog", { name: "Scheduled analysis" });
    fireEvent.click(within(modal).getByRole("checkbox", { name: /Where should I scale this week/ }));
    expect(within(modal).getByText("1 selected")).toBeTruthy();
    fireEvent.click(within(modal).getByRole("button", { name: "Save analysis" }));
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(screen.getByRole("status").textContent).toContain("Analysis 1");
  });
});
