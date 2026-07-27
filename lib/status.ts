// Backend statuses arrive lowercase and sometimes snake_cased
// ("ordered", "in_progress"). Every place that shows a status to the customer
// runs it through this so the UI reads consistently:
// "ordered" -> "Ordered", "in_progress" -> "In Progress".
export const toTitleCase = (value: unknown) =>
  String(value ?? "")
    .replace(/[_-]+/g, " ")
    .trim()
    .split(/\s+/)
    .map((w) => (w ? w.charAt(0).toUpperCase() + w.slice(1).toLowerCase() : w))
    .join(" ");
