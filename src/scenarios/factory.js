export const choice = (label, outcome, effects, options = {}) => ({
  label,
  outcome,
  effects,
  ...options,
});
export const chain = (id, delay = 65) => ({ followUp: { id, delay } });
export const category =
  (category) =>
  (id, title, summary, ...choices) => ({
    id,
    category,
    title,
    summary,
    choices: choices.map((c, i) => ({ ...c, id: "abc"[i] })),
  });
