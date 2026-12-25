import { useEffect, useRef, useState } from "react";
import { apiRequest } from "../config/api";
import { filterAndSortGames, nextStatus } from "../utils/games";
import Controls from "../components/Controls";
import GameCard from "../components/GameCard";
import GameDetails from "../components/GameDetails";
import GameForm from "../components/GameForm";

function Home({ user, onNotice, onSessionExpired }) {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);

  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [view, setView] = useState("all");

  const [selectedId, setSelectedId] = useState(null);
  const [editing, setEditing] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [busy, setBusy] = useState("");

  const detailsRef = useRef(null);
  const selectedGame = games.find((game) => game._id === selectedId);
  const isOwner = (game) => game.owner?._id === user.id;

  // Load games from the API
  useEffect(() => {
    let ignore = false;

    apiRequest("/api/games")
      .then((data) => {
        if (!ignore) setGames(data);
      })
      .catch((err) => {
        if (ignore) return;
        if (err.status === 401) onSessionExpired();
        else setLoadError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });

    return () => {
      ignore = true;
    };
  }, [reloadKey, onSessionExpired]);

  // Bring the details panel into view (useful on phones)
  useEffect(() => {
    detailsRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [selectedId]);

  function retry() {
    setLoading(true);
    setLoadError("");
    setReloadKey((key) => key + 1);
  }

  function selectGame(id) {
    setSelectedId(id);
    setEditing(false);
  }

  // Same as apiRequest, but logs the user out if the session has ended
  async function send(path, options) {
    try {
      return await apiRequest(path, options);
    } catch (err) {
      if (err.status === 401) onSessionExpired();
      throw err;
    }
  }

  function replaceGame(updated) {
    setGames((previous) =>
      previous.map((game) => (game._id === updated._id ? updated : game))
    );
  }

  async function addGame(values) {
    const created = await send("/api/games", { method: "POST", body: values });

    setGames((previous) => [...previous, created]);
    setShowForm(false);
    setSearch("");
    selectGame(created._id);
    onNotice(`"${created.title}" was added.`);
  }

  async function updateGame(values) {
    const updated = await send(`/api/games/${selectedId}`, { method: "PUT", body: values });

    replaceGame(updated);
    setEditing(false);
    onNotice(`"${updated.title}" was updated.`);
  }

  async function changeStatus(game) {
    setBusy("status");

    try {
      const updated = await send(`/api/games/${game._id}`, {
        method: "PATCH",
        body: { status: nextStatus(game.status) }
      });

      replaceGame(updated);
      onNotice(`"${updated.title}" is now ${updated.status}.`);
    } catch (err) {
      // A 401 already shows the "session ended" message
      if (err.status !== 401) onNotice(err.message, "error");
    } finally {
      setBusy("");
    }
  }

  async function deleteGame(game) {
    if (!window.confirm(`Are you sure you want to delete ${game.title}?`)) return;

    setBusy("delete");

    try {
      await send(`/api/games/${game._id}`, { method: "DELETE" });

      setGames((previous) => previous.filter((item) => item._id !== game._id));
      setSelectedId(null);
      onNotice(`"${game.title}" was deleted.`);
    } catch (err) {
      // A 401 already shows the "session ended" message
      if (err.status !== 401) onNotice(err.message, "error");
    } finally {
      setBusy("");
    }
  }

  const visibleGames = filterAndSortGames(games, { search, sortBy, view, userId: user.id });

  function emptyMessage() {
    if (search.trim()) return "No games match your search.";
    if (view === "mine") return "You have no games yet. Add your first game!";
    return "No games yet. Add your first game!";
  }

  return (
    <div className="app">
      <header>
        <h1>GameVault 🎮</h1>
        <p>Your Personal Game Library</p>
      </header>

      <main>
        <h2>{view === "mine" ? "My Games" : "All Games"}</h2>

        <button onClick={() => setShowForm(!showForm)}>
          {showForm ? "Close Form" : "+ Add New Game"}
        </button>

        {showForm && (
          <div className="game-details">
            <GameForm
              heading="Add New Game"
              submitLabel="Save Game"
              onSubmit={addGame}
              onCancel={() => setShowForm(false)}
            />
          </div>
        )}

        <Controls
          search={search}
          onSearch={setSearch}
          sortBy={sortBy}
          onSort={setSortBy}
          view={view}
          onView={setView}
        />

        {selectedGame && (
          <div className="game-details" ref={detailsRef}>
            {editing && isOwner(selectedGame) ? (
              <GameForm
                key={selectedGame._id}
                heading="Edit Game"
                submitLabel="Save Changes"
                initialGame={selectedGame}
                onSubmit={updateGame}
                onCancel={() => setEditing(false)}
              />
            ) : (
              <GameDetails
                game={selectedGame}
                isOwner={isOwner(selectedGame)}
                busy={busy}
                onChangeStatus={() => changeStatus(selectedGame)}
                onEdit={() => setEditing(true)}
                onDelete={() => deleteGame(selectedGame)}
                onClose={() => setSelectedId(null)}
              />
            )}
          </div>
        )}

        {loading && <p className="message">Loading games...</p>}

        {!loading && loadError && (
          <div className="message error" role="alert">
            <p>{loadError}</p>
            <button onClick={retry}>Try Again</button>
          </div>
        )}

        {!loading && !loadError && (
          <>
            <div className="games-list">
              {visibleGames.map((game) => (
                <GameCard
                  key={game._id}
                  game={game}
                  isOwner={isOwner(game)}
                  onSelect={selectGame}
                />
              ))}
            </div>

            {visibleGames.length === 0 && <p className="message">{emptyMessage()}</p>}
          </>
        )}
      </main>
    </div>
  );
}

export default Home;
