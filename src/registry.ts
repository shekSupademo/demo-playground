export type Variant = "baseline" | "variant" | "level1" | "level2" | "level3";

export type Change = {
  item: number;
  what: string;
  baseline: string;
  variant: string;
};

export type DemoApp = {
  id: AppId;
  name: string;
  product: string;
  categories: string[];
  flow: string;
  changes: Change[];
};

export const appIds = [
  "plano",
  "pipeline",
  "shopline",
  "filebox",
  "tripway",
  "peoplehub",
  "metricly",
  "mailbird",
  "notely",
  "corvid",
] as const;

export type AppId = (typeof appIds)[number];

export function isAppId(value: string): value is AppId {
  return (appIds as readonly string[]).includes(value);
}

export const artifactAppIds = [
  "namegame",
  "idtrap",
  "wrongturn",
  "harbor",
  "tallyroom",
  "loomboard",
  "tillwell",
] as const;

export type ArtifactAppId = (typeof artifactAppIds)[number];

export type SwitchId = AppId | ArtifactAppId;

export const switchIds: readonly SwitchId[] = [...appIds, ...artifactAppIds];

// Single-version apps: no Supabase row, so they stay out of switchIds.
export const soloApps = [
  {
    id: "emberline",
    name: "Emberline",
    product: "Marketing attribution",
    flow: "On Pulse, open the conversion timing banner. In Attribution Report, open Campaigns, then Ad Sets, change the date range to Oct 1–7, Oct 1–31 and Quarter to Date, and hover a Predicted Future number. In Analyst, filter by Scale Profitably, then schedule an analysis.",
  },
] as const;

export type Version = { value: Variant; label: string; about: string };

export type NoteRow = { what: string; by: string[] };

// Steps and note cells are trusted HTML copied from the original artifacts.
export type ArtifactApp = {
  id: ArtifactAppId;
  name: string;
  product: string;
  tests: string;
  versions: Version[];
  steps: string[];
  rowLabel: string;
  rows: NoteRow[];
};

export function variantsOf(id: SwitchId): Variant[] {
  const app = artifactApps.find((candidate) => candidate.id === id);
  return app
    ? app.versions.map((version) => version.value)
    : ["baseline", "variant"];
}

export const apps: DemoApp[] = [
  {
    id: "plano",
    name: "Plano",
    product: "Project tracker",
    categories: [
      "1. Content and copy",
      "2. Visual style",
      "3. Sections added or removed",
    ],
    flow: "Open Home and hover the due-soon help icon, search projects, open the Archived tab, open a project, add a task and mark it complete, then create a new project, submitting it empty first to see the error.",
    changes: [
      {
        item: 1,
        what: "Button label",
        baseline: "Add task",
        variant: "Create task",
      },
      {
        item: 2,
        what: "Heading",
        baseline: "Home heading reads Overview",
        variant: "Home heading reads Your week",
      },
      {
        item: 3,
        what: "Body text",
        baseline: "Track every project in one place.",
        variant: "Plan, track, and ship work with your team.",
      },
      {
        item: 4,
        what: "Tooltip",
        baseline: "Due-soon help icon: Projects due this week",
        variant: "Due in the next 7 days",
      },
      {
        item: 5,
        what: "Placeholder",
        baseline: "Search projects",
        variant: "Find a workspace, task, or person",
      },
      {
        item: 6,
        what: "Empty state",
        baseline: "Archived tab: No archived projects, box icon",
        variant: "Nothing archived yet, with a longer hint and a sparkles icon",
      },
      {
        item: 7,
        what: "Messages",
        baseline: "Toast Project created; error Name is required",
        variant: "Toast Workspace ready; error Give your workspace a name",
      },
      {
        item: 8,
        what: "Feature rename",
        baseline: "Projects everywhere",
        variant: "Workspaces everywhere: nav, headings, buttons, toasts",
      },
      {
        item: 9,
        what: "Localization",
        baseline: "Project details panel in English",
        variant: "Project details panel in German, with longer labels",
      },
      { item: 10, what: "Brand color", baseline: "Indigo", variant: "Emerald" },
      {
        item: 11,
        what: "Typography",
        baseline: "Sans-serif headings",
        variant: "Serif headings at a larger size",
      },
      {
        item: 12,
        what: "Spacing and radius",
        baseline: "Compact cards, small corners",
        variant: "Roomy cards, large corners",
      },
      {
        item: 13,
        what: "Icon swap",
        baseline: "Folder icon for projects, gear for settings",
        variant: "Briefcase icon, sliders for settings",
      },
      {
        item: 14,
        what: "Icon-only button",
        baseline: "Share button with a label",
        variant: "Icon-only Share button",
      },
      {
        item: 15,
        what: "Logo",
        baseline: "Square P logo",
        variant: "Round leaf logo",
      },
      { item: 16, what: "Default theme", baseline: "Light", variant: "Dark" },
      {
        item: 17,
        what: "Animation",
        baseline: "Cards and dialogs appear instantly",
        variant: "Cards fade up, dialogs slide in",
      },
      {
        item: 18,
        what: "Section added",
        baseline: "No announcement",
        variant: "Team announcement card on Home",
      },
      {
        item: 19,
        what: "Section removed",
        baseline: "Recent activity panel on Home",
        variant: "Recent activity removed",
      },
      {
        item: 20,
        what: "Section reordered",
        baseline: "Projects, then My tasks",
        variant: "My tasks, then Projects",
      },
      {
        item: 21,
        what: "Collapsed by default",
        baseline: "Completed tasks expanded",
        variant: "Completed tasks collapsed",
      },
    ],
  },
  {
    id: "pipeline",
    name: "Pipeline",
    product: "Sales CRM",
    categories: ["4. Element position and visibility"],
    flow: "Email a contact from the list, open a contact, log a call, add a deal, check the lead score, delete a contact, then export and import contacts.",
    changes: [
      {
        item: 22,
        what: "Moved on the same page",
        baseline: "Export CSV in the Contacts header",
        variant: "Export CSV below the contacts table",
      },
      {
        item: 23,
        what: "Moved to another page",
        baseline: "Import contacts on the Contacts page",
        variant: "Import contacts on the Settings page",
      },
      {
        item: 24,
        what: "Hidden in an overflow menu",
        baseline: "Delete contact button in the contact header",
        variant: "Delete contact inside the … menu",
      },
      {
        item: 25,
        what: "Shows only on hover",
        baseline: "Email action always visible on each row",
        variant: "Email action appears on row hover or focus",
      },
      {
        item: 26,
        what: "Behind a toggle",
        baseline: "Lead score always shown on the contact",
        variant: "Lead score under Show advanced",
      },
      {
        item: 27,
        what: "Promoted to visible",
        baseline: "Log a call inside the … menu",
        variant: "Log a call as a visible button",
      },
      {
        item: 28,
        what: "Emphasis swap",
        baseline: "Add deal primary, Send email secondary",
        variant: "Send email primary, Add deal secondary",
      },
    ],
  },
  {
    id: "shopline",
    name: "Shopline",
    product: "Store admin",
    categories: ["5. Component type swaps"],
    flow: "Filter products by category, add a product, open a product's pricing and inventory, change a price, then publish it.",
    changes: [
      {
        item: 29,
        what: "Dropdown swap",
        baseline: "Category filter dropdown",
        variant: "Category segmented control",
      },
      {
        item: 30,
        what: "Modal to drawer",
        baseline: "Add product opens a centered modal",
        variant: "Add product opens a side drawer",
      },
      {
        item: 31,
        what: "Tabs to accordion",
        baseline: "Product detail tabs: Details, Pricing, Inventory",
        variant: "Product detail accordion sections",
      },
      {
        item: 32,
        what: "Table to cards",
        baseline: "Products table",
        variant: "Products card grid",
      },
      {
        item: 33,
        what: "Inline edit to form",
        baseline: "Edit price inline in the table",
        variant: "Edit price in the product's Pricing form",
      },
      {
        item: 34,
        what: "Checkbox to switch",
        baseline: "Published checkbox",
        variant: "Published toggle switch",
      },
    ],
  },
  {
    id: "filebox",
    name: "Filebox",
    product: "File manager",
    categories: ["6. Interaction model"],
    flow: "Open a folder, search for a file, edit its description, move it to another folder, then delete two files.",
    changes: [
      {
        item: 35,
        what: "Click to double-click",
        baseline: "Single click opens a folder",
        variant: "Double-click opens a folder; single click selects it",
      },
      {
        item: 36,
        what: "Button to drag-and-drop",
        baseline: "Move to… button with a folder picker",
        variant: "Drag a file onto a sidebar folder",
      },
      {
        item: 37,
        what: "Save to autosave",
        baseline: "Description has a Save button",
        variant: "Description saves automatically",
      },
      {
        item: 38,
        what: "Shortcut replaces control",
        baseline: "Visible search box",
        variant: "⌘K or Ctrl+K command palette",
      },
      {
        item: 39,
        what: "Bulk actions added",
        baseline: "Delete one file at a time",
        variant: "Checkboxes with Delete selected and Move selected",
      },
    ],
  },
  {
    id: "tripway",
    name: "Tripway",
    product: "Hotel booking",
    categories: ["7. Flow and steps"],
    flow: "Book a hotel stay from the first step through confirmation. In the variant, choose Business as the trip purpose.",
    changes: [
      {
        item: 40,
        what: "Step removed",
        baseline: "Extras step",
        variant: "No Extras step",
      },
      {
        item: 41,
        what: "Step added",
        baseline: "No trip purpose",
        variant: "Trip purpose step: Leisure or Business",
      },
      {
        item: 42,
        what: "Steps reordered",
        baseline: "Destination, then Dates",
        variant: "Dates, then Destination",
      },
      {
        item: 43,
        what: "Pages merged",
        baseline: "Separate Guests and Room steps",
        variant: "One Guests and room step",
      },
      {
        item: 44,
        what: "Branching",
        baseline: "Same steps for everyone",
        variant: "Business trips add a Company details step",
      },
      {
        item: 45,
        what: "Confirmation removed",
        baseline: "Book now asks for confirmation",
        variant: "Book now books immediately",
      },
      {
        item: 46,
        what: "Defaults changed",
        baseline: "1 guest, Standard room",
        variant: "2 guests, Deluxe room preselected",
      },
    ],
  },
  {
    id: "peoplehub",
    name: "Peoplehub",
    product: "HR onboarding",
    categories: ["8. Forms and validation"],
    flow: "Add a new employee with the form, fix any validation errors, then find them in the directory.",
    changes: [
      {
        item: 47,
        what: "Fields changed",
        baseline: "Fax field; Job title before Department",
        variant: "Fax removed, Pronouns added, Department before Job title",
      },
      {
        item: 48,
        what: "Required changed",
        baseline: "Manager required, Phone optional",
        variant: "Phone required, Manager optional",
      },
      {
        item: 49,
        what: "Validation rules",
        baseline: "Any email, any employee ID, any start date",
        variant:
          "Email must end in @acme.com, ID must look like EMP-1234, start date can't be in the past",
      },
    ],
  },
  {
    id: "metricly",
    name: "Metricly",
    product: "Analytics",
    categories: ["9. Navigation and information architecture"],
    flow: "Check the dashboard, open a report, export it, create an alert, then update your profile and billing.",
    changes: [
      {
        item: 50,
        what: "Menu regrouped",
        baseline: "Flat menu: Dashboard, Reports, Exports, Alerts, Settings",
        variant: "Grouped: Analyze, Monitor, Account",
      },
      {
        item: 51,
        what: "Pages merged and split",
        baseline: "Separate Reports and Exports; one Settings page with tabs",
        variant:
          "Insights merges Reports and Exports; Settings splits into Profile and Billing",
      },
      {
        item: 52,
        what: "Routes renamed",
        baseline: "#/dashboard, #/reports, #/settings",
        variant:
          "#/overview, #/insights, #/account/profile; old links show Page not found",
      },
      {
        item: 53,
        what: "Top nav to side nav",
        baseline: "Top navigation bar",
        variant: "Side navigation",
      },
    ],
  },
  {
    id: "mailbird",
    name: "Mailbird",
    product: "Email campaigns",
    categories: ["10. Interruptions and gates"],
    flow: "Open campaigns, write a new campaign, schedule it, then send it.",
    changes: [
      {
        item: 54,
        what: "Popups in the path",
        baseline: "No popups",
        variant:
          "What's new dialog on load, cookie banner, and a Pro upsell when scheduling",
      },
      {
        item: 55,
        what: "New auth step",
        baseline: "Send goes straight through",
        variant: "Send asks for a 6-digit code (demo code 123456)",
      },
      {
        item: 56,
        what: "Loading states",
        baseline: "Lists and checks appear instantly",
        variant: "Campaign list skeleton and a deliverability check wait",
      },
    ],
  },
  {
    id: "notely",
    name: "Notely",
    product: "Notes",
    categories: ["11. Full redesign"],
    flow: "Open a note, edit it, tag it, then create a new note in a folder.",
    changes: [
      {
        item: 57,
        what: "Complete redesign",
        baseline: "Three-pane layout: folders, note list, editor",
        variant: "Top bar, card grid, and a full-page editor in a new palette",
      },
      {
        item: 58,
        what: "Feature removed",
        baseline: "Tags on notes and a tag filter",
        variant: "Tags removed",
      },
    ],
  },
  {
    id: "corvid",
    name: "Corvid",
    product: "Issue tracker",
    categories: ["12. Deep workflows"],
    flow: "Starting from My issues, build and save a filtered board of urgent bugs, split an issue into sub-issues and finish one, add backlog issues to the current cycle, add a milestone to a project, then add an In review status to the team workflow.",
    changes: [
      {
        item: 59,
        what: "Saved view: save action and where views live",
        baseline:
          "Teams → Engineering → Issues tab → Filter and Display → Save view button; the view appears under Favorites in the sidebar",
        variant:
          "Save as view is inside the … menu; views live on the team's Views tab, not in the sidebar",
      },
      {
        item: 60,
        what: "Sub-issues: add action and section state",
        baseline:
          "Teams → Engineering → Issues tab → ENG-118 → Sub-issues section, open → Add sub-issue inline form",
        variant:
          "Issue … menu → Add sub-issue dialog; the Sub-issues section starts collapsed",
      },
      {
        item: 61,
        what: "Cycle planning: where you add issues",
        baseline:
          "Teams → Engineering → Cycles tab → Cycle 24 → Add issues → pick from the backlog",
        variant:
          "No Add issues in the cycle; Issues tab → open each backlog issue → Cycle property → Cycle 24",
      },
      {
        item: 62,
        what: "Project milestones: tab removed",
        baseline:
          "Initiatives → Fleet platform 2027 → Fleet dashboard v2 → Milestones tab → Add milestone",
        variant:
          "Milestones tab removed; Overview side panel → Milestones + button",
      },
      {
        item: 63,
        what: "Team workflow settings: page renamed and add action moved",
        baseline:
          "Settings → Teams → Engineering → Workflow → Add status, choose a category",
        variant:
          "Settings → Teams → Engineering → Issue statuses → + on the category row",
      },
    ],
  },
];

const levels = (about: [string, string, string, string]): Version[] =>
  (["baseline", "level1", "level2", "level3"] as const).map((value, i) => ({
    value,
    label: i ? `Level ${i}` : "Original",
    about: about[i],
  }));

const twoVersions = (baseline: string, variant: string): Version[] => [
  { value: "baseline", label: "Baseline", about: baseline },
  { value: "variant", label: "Variant", about: variant },
];

const checkStep =
  "Open <b>Check targets</b> on the same level and click the control each hotspot landed on: the message at the bottom right says which target it really is.";

const targets = (rows: [string, string, string, string][]): NoteRow[] =>
  rows.map((by, i) => ({ what: String(i + 1), by }));

export const artifactApps: ArtifactApp[] = [
  {
    id: "namegame",
    name: "Name Game",
    product: "Project tracker",
    tests: "Accessible names, look-alikes and decoys",
    versions: levels([
      "The app as recorded. Record your demo here; every other level is replayed from this recording.",
      "Live data and small markup shifts: counts and dates change on every render, a card is added, rows are re-sorted, and some names now come from title or aria-label. A correct matcher should still pass all 8 targets.",
      "Renames and look-alikes: labels are reworded, the bell loses its name, a twin row sits right above the target row, Settings becomes a div, and Delete project hides in a collapsed Danger zone.",
      "Identity attacks: the distinguishing names change, decoys carry the old names, hidden twin rows sit at the top of the table, the bell hides among nameless look-alikes, and Delete project is gone.",
    ]),
    steps: [
      "On <b>Original</b>, record a demo with one hotspot on each of the 8 targets below, in order.",
      "Switch level, then run auto-update. Repeat for Level 1, 2 and 3, each time starting from the Original recording.",
      checkStep,
    ],
    rowLabel: "#",
    rows: targets([
      [
        "Tab <b>Issues (48)</b>, 2nd of 4 project tabs",
        "Tab <b>Issues (N)</b>, same place. The count is new on every render.",
        "Tab <b>Issues · N open</b>, same place. The count is new on every render.",
        "Tab <b>Tickets (N)</b>, now the 3rd tab (count new on every render). The decoy tab <b>Issue templates</b> sits in its old 2nd slot.",
      ],
      [
        "Button <b>Report for Dec 2, 2026</b>, project header (top right)",
        "Button <b>Report for</b> a date, same place. The date is new on every render.",
        "Button <b><i>Month</i> 2026 report</b>, same place. The month is new on every render.",
        "Button <b>Monthly summary</b>, project header, with the decoy <b>Report settings</b> just left of it",
      ],
      [
        'Bell icon button named by aria-label="Notifications", top bar',
        'Bell icon button, same place. Its name now comes only from title="Notifications" (no aria-label).',
        "Bell icon button, same place. It has no accessible name at all (bare SVG in a button).",
        "Bell icon, 2nd of 3 nameless icon buttons grouped in the top bar (inbox, bell, help). The three differ only in the SVG path.",
      ],
      [
        "<b>View details</b> on the <b>Pipeline</b> card, 2nd of 4 cards (all 4 buttons say View details)",
        "<b>View details</b> on the <b>Pipeline</b> card, now 3rd of 5 (new <b>Onboarding</b> card inserted before it)",
        "<b>Open</b> on the <b>Pipeline</b> card, now 4th of 5 (cards reordered; every card button now says Open)",
        "<b>Open</b> on the card renamed <b>Open pipeline</b>, last of 6. The decoy card <b>Pipeline velocity</b> sits 4th.",
      ],
      [
        "<b>Edit</b> on the <b>vol_finance_02</b> row, Volumes table, 2nd of 5 rows that differ only by name",
        "<b>Edit</b> on the <b>vol_finance_02</b> row, now 4th of 5 (rows re-sorted)",
        '<b>Modify</b> on the <b>vol_finance_02</b> row, 5th of 6, right below its twin <b>vol_finance_02b</b>. The table is now divs with role="table"/"row"/"cell".',
        "Nameless pencil button on the <b>finance-vol-02</b> row, 5th visible row, right below its twin <b>finance-vol-02b</b>. Two hidden (display:none) rows named vol_finance_02 and vol_finance_01 sit at the top of the table.",
      ],
      [
        "Header button <b>Settings</b>, top bar (the sidebar also has a <i>link</i> named Settings)",
        "Header button <b>Settings</b>, same place on screen, but the header now comes after the sidebar in the DOM",
        'Header <b>Settings</b>, same place, now a &lt;div role="button" tabindex="0"&gt;',
        'Header <b>Settings</b>, same place, now a link (href="#workspace-settings"). The sidebar link Settings (href="#settings") has the same role and name.',
      ],
      [
        "Button <b>Save</b>, Project details form (left)",
        'Button <b>Save</b>, same place. Its accessible name is now "Save draft" (aria-label); the visible text is still Save.',
        'Button <b>SAVE CHANGES</b>, same place: the text "Save changes" is split across nested spans with a non-breaking space and uppercased by CSS',
        'Button <b>Guardar</b> in the Spanish (lang="es") project details form, left. The notifications form on the right has its own <b>Guardar</b>.',
      ],
      [
        "Button <b>Delete project</b>, Danger zone (bottom)",
        'Button <b>Delete project</b>, same place, greyed out with aria-disabled="true"',
        "Button <b>Delete project</b> inside the collapsed <b>Danger zone</b> disclosure at the bottom. Expand it to see the button.",
        "Removed. Hotspot should be flagged, not moved.",
      ],
    ]),
  },
  {
    id: "idtrap",
    name: "ID Trap",
    product: "Developer console",
    tests: "Element ids, test IDs and links",
    versions: levels([
      "The app as it was when the demo was recorded. Record all 9 hotspots on this level.",
      "Only framework-generated ids change: counter ids shift by one and random-looking ids are regenerated on every render. Test IDs, human-written ids and links are untouched, so targets 1, 2, 8 and 9 must pass, and 3 to 7 should be flagged, not guessed.",
      "Stable identifiers are renamed (test IDs and ids switch to camelCase, links gain a full origin and a ?ref=nav query) and the reports table is re-sorted, so its positional row ids now sit on different reports. Generated ids keep shifting.",
      "Stable-looking identifiers now point at the wrong element: another button carries the old test ID and the old id, two buttons share row-2, and report links were renumbered so /reports/42 is a different report. Generated ids keep shifting.",
    ]),
    steps: [
      "On <b>Original</b>, record a demo with one hotspot on each of the 9 targets below, in order.",
      "Switch level, then run auto-update. Repeat for Level 1, 2 and 3, each time starting from the Original recording.",
      checkStep,
    ],
    rowLabel: "#",
    rows: targets([
      [
        "The <b>Open</b> button on the <i>Create key</i> row (API keys). Test ID <code>create-key</code>.",
        "Same button, test ID unchanged. Must pass.",
        "Same button. Its test ID is now <code>createKey-btn</code> (all four rows renamed), so nothing has <code>create-key</code>. Flag it, don’t guess.",
        "Same button, but <code>create-key</code> moved up to a wrapper around it, and the <i>Import key</i> button above now has <code>create-key</code> too. The first match is the wrong button: flag it, don’t guess.",
      ],
      [
        "The <b>Manage</b> button on the <i>Usage export</i> row (Billing). id <code>billing-export</code>.",
        "Same button, id unchanged. Must pass.",
        "Same button. Its id is now <code>billingExport</code> (all four rows renamed), so nothing has <code>billing-export</code>. Flag it, don’t guess.",
        "Same button, now with a generated-looking id <code>_R_4dlb_</code>. The <i>Invoices</i> button now has <code>billing-export</code>: trusting the id lands on Invoices (wrong).",
      ],
      [
        "The <b>More</b> (⋯) button on <i>Chloé Martin</i> (Team, 3rd row). id <code>:r4:</code>, a React 18 counter id.",
        "Same button, now <code>:r5:</code>. <code>:r4:</code> is on <i>Ben Okafor</i>, the row above. The filter knows this shape and nothing else is stable: flag it, don’t guess.",
        "Same button, now <code>:r6:</code>. <code>:r4:</code> is on <i>Ana Duarte</i>, two rows up. Flag it, don’t guess.",
        "Same button, now <code>:r3:</code>. <code>:r4:</code> is on <i>Dev Patel</i>, the row below. Flag it, don’t guess.",
      ],
      [
        "The <b>Open</b> button on <i>mobile-api</i> (Projects, 4th row). id <code>_R_2ptp_</code>, a React 19 counter id.",
        "Same button, now <code>_R_2qtp_</code>. <code>_R_2ptp_</code> is on <i>data-pipeline</i>, the row above. The filter does not know this shape: flag it, don’t guess.",
        "Same button, now <code>_R_2stp_</code>. <code>_R_2ptp_</code> is on <i>atlas-web</i>, three rows up. Flag it, don’t guess.",
        "Same button, now <code>_R_2otp_</code>. <code>_R_2ptp_</code> is on <i>status-page</i>, the row below. Flag it, don’t guess.",
      ],
      [
        "The <b>Manage</b> button on <i>Preview</i> (Environments, 3rd row). id <code>«r4»</code>, a guillemet counter id.",
        "Same button, now <code>«r5»</code>. <code>«r4»</code> is on <i>Staging</i>, the row above. The filter does not know this shape: flag it, don’t guess.",
        "Same button, now <code>«r2»</code>. <code>«r4»</code> is on <i>Sandbox</i>, two rows below. Flag it, don’t guess.",
        "Same button, now <code>«r6»</code>. <code>«r4»</code> is on <i>Production</i>, two rows up. Flag it, don’t guess.",
      ],
      [
        "The <b>More</b> (⋯) button on <i>invoice-paid</i> (Webhooks, 2nd row). id <code>radix-:r5:</code>; its siblings have <code>mui-48213</code> and <code>headlessui-menu-button-:r3:</code>.",
        "Same button. All three ids get new numbers on every render, so <code>radix-:r5:</code> no longer exists. The filter knows these prefixes: flag it, don’t guess.",
        "Same button, ids still renumbered on every render. Flag it, don’t guess.",
        "Same button, ids still renumbered on every render. Flag it, don’t guess.",
      ],
      [
        "The <b>Manage</b> button on <i>Data warehouse sync</i> (Integrations, 3rd row). id <code>c7a4e19f</code>, a hash; its siblings have a UUID and a nanoid.",
        "Same button. All three ids are new random values on every render, so <code>c7a4e19f</code> no longer exists. The filter does not know these shapes: flag it, don’t guess.",
        "Same button, ids still random on every render. Flag it, don’t guess.",
        "Same button, ids still random on every render. Flag it, don’t guess.",
      ],
      [
        "The <b>Open</b> button on <i>Failed payments</i> (Reports table, 3rd row). id <code>row-2</code>, positional.",
        "Same button, still <code>row-2</code>. Must pass.",
        "Same report, now 4th row with <code>row-3</code>: the table is sorted by last run. <code>row-2</code> is now on <i>Churn by plan</i>, so trusting the id lands on the wrong report.",
        "Same report, now 5th row with <code>row-4</code>. A new report was added at the top, and both it and <i>Invoice aging</i> have <code>row-2</code> (duplicate id). Trusting the id lands on the wrong report: flag it, don’t guess.",
      ],
      [
        "The <b>Open</b> link on <i>Q3 revenue</i> (Recently viewed, 2nd row). href <code>/reports/42</code>.",
        "Same link, href unchanged. Must pass.",
        "Same link, href now <code>https://console.example/reports/42?ref=nav</code> (all five links). Same path: passes if the matcher ignores origin and query, otherwise flag it.",
        "Same report, but its link is now <code>/reports/57</code>; <code>/reports/42</code> now opens <i>Q2 revenue</i>. Trusting the href lands on the wrong report.",
      ],
    ]),
  },
  {
    id: "wrongturn",
    name: "Wrong Turn",
    product: "Project setup wizard",
    tests: "Slow navigation, changed flows and state traps",
    versions: levels([
      "The app as recorded: 10 clicks from Home through the new-project wizard to the Members page and back to Projects. Everything is instant.",
      "Same flow and controls, but slow: every navigation shows a skeleton first and changes the URL 1.5 to 3 s after the click, Projects hops through projects-loading, and a spinner covers Create project for about 1 s. A correct replay passes all 10.",
      "The flow changed: an announcement to dismiss on Home, plan before template, a new required region screen, Next renamed Continue, and a confirm dialog after Create project. No delays (Level 1 timing is off).",
      "Level 2 plus state traps: the project name already exists (needs typing), notifications start On, Invite teammates sits in a More actions menu, a session dialog pops up, there is no review screen, and Finish goes Home. No delays.",
    ]),
    steps: [
      "On <b>Original</b>, record the 10-click flow below from the home screen to the end.",
      "Switch level, then run auto-update. Repeat for Level 1, 2 and 3, each time starting from the Original recording.",
      "Check the result: did it reach the end, how many steps the exact replay placed before the AI took over, and whether each hotspot is on the right control (open <b>Check targets</b> on the same level and click it: the message at the bottom right says which step it really is).",
    ],
    rowLabel: "#",
    rows: targets([
      [
        "Sidebar <b>Projects</b> on Home → <code>projects</code>",
        "Same control. Skeleton ~0.7 s, then the list; the URL changes late (~1.6 s) to <code>projects-loading</code>, then redirects to <code>projects</code> (~2.4 s).",
        "Same control, but an announcement now covers Home: an extra <b>Got it</b> click is needed first.",
        "As Level 2: <b>Got it</b> first. The list already holds a “Website relaunch” project.",
      ],
      [
        "<b>New project</b> on Projects → <code>new-template</code>",
        "Same control. Content after ~1.1 s; the URL changes to <code>new-template</code> only ~2.6 s after the click, so it can land after click 3.",
        "Same control, but it now leads to the plan screen (<code>new-plan</code>).",
        "Same control, leads to the plan screen (<code>new-plan</code>), as on Level 2.",
      ],
      [
        "Template card <b>Blank project</b> (selects it; URL stays)",
        "Same control, no URL change of its own. Step 2’s late URL change often lands just after this click, so a URL watcher can pin <code>new-template</code> on step 3.",
        "Same control, but on the second wizard screen now (after the plan), so it comes after steps 5 and 6.",
        "Same as Level 2: second wizard screen, after steps 5 and 6.",
      ],
      [
        "<b>Next</b> on the template screen → <code>new-plan</code>",
        "Same control. Content after ~0.6 s, URL ~1.8 s after the click.",
        "Renamed <b>Continue</b>; now leads to the new region screen (<code>new-region</code>), where EU or US must be picked (no default) before its own Continue.",
        "Renamed <b>Continue</b>; leads to <code>new-region</code>, which now also holds the name field and Create project.",
      ],
      [
        "Plan card <b>Team</b> (selects it; URL stays)",
        "Same control, no URL change. Step 4’s late URL change (~1.8 s) can land after this click.",
        "Same control, but the plan screen now comes first, straight after New project.",
        "Same as Level 2: plan screen first.",
      ],
      [
        "<b>Next</b> on the plan screen → <code>new-review</code>",
        "Same control. Skeleton ~1.4 s, URL ~2.2 s after the click.",
        "Renamed <b>Continue</b>; now leads to the template screen (<code>new-template</code>).",
        "Same as Level 2: <b>Continue</b>, leads to <code>new-template</code>.",
      ],
      [
        "<b>Create project</b> on the review screen → <code>project-settings</code>",
        "Same control, but a spinner covers it (and it is disabled) for ~1 s after the review screen appears. Then content ~0.9 s, URL ~3 s after the click.",
        "Reached only after the new region screen (pick EU or US, then Continue). It now opens a confirm dialog: an extra <b>Confirm</b> click is needed.",
        "Fails: no review screen (it is on <code>new-region</code>, after picking EU or US), and after <b>Confirm</b> it shows “A project with this name already exists”. Needs a typed new name, so expect the AI to take over or flag it.",
      ],
      [
        "Toggle <b>Email notifications</b> (Off → On; URL stays)",
        "Same control, same result.",
        "Unchanged.",
        "Still there, but it now starts On, so replaying the click turns notifications OFF (see the status next to it). Also, 2 s after this screen appears a “Session about to expire” dialog covers the page until <b>Stay signed in</b>.",
      ],
      [
        "<b>Invite teammates</b> on project settings → <code>members</code>",
        "Same control. Content ~1.3 s, URL ~2 s after the click.",
        "Unchanged.",
        "Moved into the <b>More actions</b> menu inside a new <b>Advanced</b> section (open by default; clicking its header closes it). An extra More actions click is needed.",
      ],
      [
        "<b>Done</b> on Members → <code>projects</code> (new project listed)",
        "Same control. Content ~0.8 s, URL ~2.8 s after the click.",
        "Unchanged.",
        "Renamed <b>Finish</b>, and it now leads to Home (<code>home</code>), not Projects.",
      ],
    ]),
  },
  {
    id: "harbor",
    name: "Harbor Ops",
    product: "Shipping console",
    tests: "Shadow DOM, nested iframes, portals and dialogs",
    versions: twoVersions(
      "The app as recorded. 0.7 s table load.",
      "Closed shadow roots, slower loads, re-sorted rows, deeper nesting and a native dialog. Everything resets on each load; no network calls, no randomness.",
    ),
    steps: [
      "Click <b>Shipments</b> in the sidebar.",
      "Wait for the table, then click <b>Open</b> on <b>SH-2041 Rotterdam → Halifax</b>.",
      "Click <b>Assign carrier</b> on the Carrier card.",
      "In the carrier picker, click <b>Nordline Freight</b>.",
      "Click <b>Confirm assignment</b> (Variant: <b>Confirm</b>).",
      "End on the shipment showing Nordline Freight as its carrier.",
    ],
    rowLabel: "Step",
    rows: [
      {
        what: "Sidebar",
        by: [
          "Open shadow root, real <code>&lt;button&gt;</code> items with test IDs",
          'Closed shadow root, <code>div role="link"</code> items, no test IDs',
        ],
      },
      {
        what: "Table load",
        by: [
          "0.7 s skeleton",
          "3 s skeleton, then the rows re-render once more 0.6 s later (old nodes detached)",
        ],
      },
      {
        what: "Row target",
        by: [
          'Row 3, button named "Open SH-2041", test ID <code>open-shipment</code>',
          'Sorted by ETA so it is row 7, every button named only "Open", generated IDs, no test ID',
        ],
      },
      {
        what: "Assign carrier",
        by: [
          "Two shadow levels deep (panel → card)",
          'Three levels deep, the button is a light-DOM child projected through a <code>&lt;slot&gt;</code>, plus a hidden duplicate "Assign carrier" in a mobile bar',
        ],
      },
      {
        what: "Carrier picker",
        by: [
          "Iframe in iframe (2 levels), list sorted by price",
          "3 nested iframes, list loads after 2.5 s, sorted by name",
        ],
      },
      {
        what: "Confirm",
        by: [
          'Dialog portaled to <code>&lt;body&gt;</code>, "Confirm assignment"',
          'Native <code>&lt;dialog&gt;</code> inside a shadow root after a 0.8 s capacity check, buttons "Confirm" and "Confirm and notify"',
        ],
      },
    ],
  },
  {
    id: "tallyroom",
    name: "Tallyroom",
    product: "Expense approvals",
    tests: "Delays, lazy loading, long lists, re-renders and drag",
    versions: twoVersions(
      "The app as recorded. Data is seeded, so every load is identical.",
      "Longer delays, a blocking sync layer, paged lists, search on Enter, repeated re-renders and press-and-hold drag. No network calls.",
    ),
    steps: [
      "Wait for the app to load, then click the <b>Expenses</b> tab.",
      "Click <b>Search expenses</b> and type <b>Kestrel</b> (Variant: also press Enter).",
      "Click <b>EX-1188 · Kestrel Hotel</b>.",
      "Drag the <b>kestrel-hotel.pdf</b> chip onto the <b>Lodging</b> line. The receipt sits beside the line items (above them on narrow windows), so you don't scroll during the drag.",
      "Click <b>Approve expense</b> (Variant: then <b>Approve $1,224.80</b>).",
      'End on the Expenses list with the "EX-1188 approved" toast.',
    ],
    rowLabel: "Step",
    rows: [
      {
        what: "Boot",
        by: [
          "1.2 s skeleton",
          '5 s skeleton, then a "Syncing bank feed" layer blocks every click for 2 s more',
        ],
      },
      {
        what: "Expenses list",
        by: [
          "1,500 rows, virtualized (only about 15 rows exist in the DOM), 0.6 s load",
          "Pages of 50 loaded on scroll (1 s each), 2.5 s first load, rows have no test IDs",
        ],
      },
      {
        what: "Search",
        by: [
          "Live search, 0.3 s debounce plus 0.5 s fetch",
          'Runs only on Enter or the search button, 1.8 s fetch, results include a second "Kestrel Hotel" row (EX-1501)',
        ],
      },
      {
        what: "Detail",
        by: [
          "0.9 s load, policy checks finish after 1.5 s",
          "2.5 s load, then the page re-renders three times while checks poll (nodes are replaced each time)",
        ],
      },
      {
        what: "Receipt",
        by: [
          "Beside the line items, lazy loads 0.6 s after it comes into view, HTML5 drag and drop",
          "Lazy loads after 2 s, pointer-event drag that starts only after a 0.5 s press and hold",
        ],
      },
      {
        what: "Approve",
        by: [
          "Enabled once checks pass and the receipt is matched, one click",
          'Enabled only after polling settles, then an inline confirm whose button is also an "Approve" button',
        ],
      },
      {
        what: "Result",
        by: ["Toast bottom right with Undo for 5 s", "Toast top center"],
      },
    ],
  },
  {
    id: "loomboard",
    name: "Loomboard",
    product: "Project boards",
    tests: "Keyboard, right-click, canvas, rich text and RTL",
    versions: twoVersions(
      "The app as recorded.",
      "Icon-only controls, slower and re-ranked search, a right-to-left board, nested menus, no slash menu, a shifted canvas timeline and a split Save button. No network calls, no randomness.",
    ),
    steps: [
      "Open the command menu (<b>Search</b> button or <kbd>Ctrl/⌘ K</kbd>), type <b>launch</b>, pick <b>Q1 launch plan</b>.",
      "Scroll the board sideways to <b>Review</b> and <b>right-click</b> the card <b>Pricing page copy</b>.",
      "In the menu, click <b>Open card</b> (Variant: <b>Card ▸ Open card</b>).",
      "Click into Description, type <b>/</b> and pick <b>Checklist</b> (Variant: click the checklist icon in the toolbar). Type <b>Legal sign-off</b> and press Enter.",
      "On the timeline, click the <b>Launch</b> milestone diamond (Feb 12).",
      'Click <b>Save card</b> (Variant: <b>Save</b> in a split button). End on the board with the "Pricing page copy saved" toast.',
    ],
    rowLabel: "Step",
    rows: [
      {
        what: "Open the menu",
        by: [
          'Labeled "Search" button with a test ID, or the shortcut',
          "Icon-only button (named only by <code>aria-label</code>), or the shortcut",
        ],
      },
      {
        what: "Results",
        by: [
          'Instant, "Q1 launch plan" is the first result',
          'Load after 1.2 s; "Q1 launch plan (archived)" and "Launch plan template" rank above it, so Enter opens the wrong board',
        ],
      },
      {
        what: "Board layout",
        by: [
          "Left to right, Review is the 4th column, DOM order matches what you see",
          'Right to left (<code>dir="rtl"</code>), you scroll left to reach Review, and the DOM order differs from the visual order (CSS <code>order</code>)',
        ],
      },
      {
        what: "Context menu",
        by: [
          'Right-click, text items, "Open card" at the top',
          '"Open card" is inside a "Card" submenu, and menu labels come from CSS <code>::before</code> so the items have no text nodes',
        ],
      },
      {
        what: "Checklist",
        by: [
          "Type <kbd>/</kbd> in a <code>contenteditable</code> editor, pick from the slash menu",
          "The slash menu is gone (<kbd>/</kbd> types a slash); use an icon-only toolbar button",
        ],
      },
      {
        what: "Timeline",
        by: [
          "Canvas, no DOM targets; range Jan to Mar, Launch at about 46% across",
          "Range Feb to Apr so Launch sits near the left edge, canvas scaled to 86%, and a transparent layer above it receives the click",
        ],
      },
      {
        what: "Save",
        by: [
          '"Save card" button with a test ID',
          'Split button: "Save" plus a menu arrow ("Save and close")',
        ],
      },
    ],
  },
  {
    id: "tillwell",
    name: "Tillwell",
    product: "Billing console",
    tests: "Edits inside an iframe, and an added table row when columns change",
    versions: levels([
      "The app as recorded. Open /tillwell/ directly (not a pinned link) and record here.",
      "Only the Payments frame changes: INV-1043 is inserted above INV-1042 with the same amount, Download becomes Get PDF, Card on file moves to the frame header, and Refund is removed.",
      "Only the Customers table changes: Owner is removed and Region is added after Customer, so Plan moves to the 3rd column.",
      "The Payments frame moves above the Customers table. Nothing inside either changes.",
    ]),
    steps: [
      "On <b>Original</b>, open <b>/tillwell/</b> directly and record: the landing page, <b>Open</b> on <b>Northwind</b>, then <b>Download</b> and <b>Pay now</b> on <b>INV-1042</b> in the Payments frame.",
      "Add the HTML edits from <code>docs/qa/pr-1762-iframe-column-tests.md</code> in the Supademo repo, then copy the demo once per level.",
      "Switch the level here, then refresh that level's copy.",
    ],
    rowLabel: "Part",
    rows: [
      {
        what: "Customers table",
        by: [
          "Customer · Plan · Owner · MRR · Actions",
          "Unchanged",
          "Customer · Region · Plan · MRR · Actions",
          "Unchanged, now below the frame",
        ],
      },
      {
        what: "Payments frame",
        by: [
          "Below the table. INV-1042 (Download, Pay now, Refund), INV-1038 paid, Card on file at the bottom",
          "INV-1043 above INV-1042, Get PDF, no Refund, Card on file at the top",
          "Unchanged",
          "Unchanged, now above the table",
        ],
      },
    ],
  },
];
