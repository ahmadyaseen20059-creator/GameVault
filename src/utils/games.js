export const STATUSES = ["Backlog", "Playing", "Completed"];

export function nextStatus(status) {
  const index = STATUSES.indexOf(status);
  return STATUSES[(index + 1) % STATUSES.length];
}

// The "My Games" view, the search and the sort all work together
export function filterAndSortGames(games, { search, sortBy, view, userId }) {
  const text = search.trim().toLowerCase();

  const filtered = games.filter(
    (game) =>
      (view !== "mine" || game.owner?._id === userId) &&
      (game.title || "").toLowerCase().includes(text)
  );

  return filtered.sort((a, b) => {
    if (sortBy === "rating") {
      return (b.rating || 0) - (a.rating || 0);
    }

    if (sortBy === "year") {
      return (b.year || 0) - (a.year || 0);
    }

    return (a.title || "").localeCompare(b.title || "");
  });
}
