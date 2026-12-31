/** True when any of the fields contains the query, ignoring case. */
export function matches(query, ...fields) {
  const needle = query.trim().toLowerCase();
  return !needle || fields.join(" ").toLowerCase().includes(needle);
}
