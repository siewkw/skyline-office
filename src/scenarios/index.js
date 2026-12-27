import approvals from "./approvals";
import signatures from "./signatures";
import projects from "./projects";
import people from "./people";
import surprises from "./surprises";
import followups from "./followups";
export const categories = [
  "Approvals",
  "Signatures",
  "Project calls",
  "People issues",
  "Surprises",
];
export const rootScenarios = [
  ...approvals,
  ...signatures,
  ...projects,
  ...people,
  ...surprises,
];
export const followUpScenarios = followups;
export const scenarios = [...rootScenarios, ...followups];
export const scenarioById = (id) => scenarios.find((s) => s.id === id);
