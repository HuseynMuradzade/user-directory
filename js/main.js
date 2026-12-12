// Reflection: Why should ui.js not call fetch or localStorage directly?
// Each module should have one job. ui.js only draws the data it receives, so
// the server or the storage can change without touching the page code. It is
// also easier to read, test and reuse.
import { getUsers } from "./api.js";
import { getPosts } from "./posts.js";
import { KEYS, load, save, saveCache, loadCache } from "./storage.js";
import { renderUsers, showMessage } from "./ui.js";

const state = {
  users: [],
  favs: load(KEYS.favs, []),
  search: "",
  favOnly: false,
  openId: null, // user whose posts are shown
  posts: {}, // userId -> posts
};

function visibleUsers() {
  return state.users
    .filter((u) => u.name.toLowerCase().includes(state.search))
    .filter((u) => !state.favOnly || state.favs.includes(u.id));
}

const render = () =>
  renderUsers(visibleUsers(), state.favs, state.openId, state.posts[state.openId]);

async function togglePosts(id) {
  state.openId = state.openId === id ? null : id;
  render();
  if (state.openId === null) return;
  try {
    let posts = loadCache(KEYS.posts + id);
    if (!posts) {
      posts = await getPosts(id);
      saveCache(KEYS.posts + id, posts);
    }
    state.posts[id] = posts;
    render();
  } catch (err) {
    if (state.openId === id) state.openId = null;
    render();
    showMessage(err.message, true);
  }
}

document.getElementById("search").addEventListener("input", (e) => {
  state.search = e.target.value.trim().toLowerCase();
  render();
});
document.getElementById("favOnly").addEventListener("change", (e) => {
  state.favOnly = e.target.checked;
  render();
});
document.getElementById("list").addEventListener("click", (e) => {
  if (!e.target.matches(".fav, .name")) return;
  const id = Number(e.target.closest("li").dataset.id);
  if (e.target.matches(".name")) return togglePosts(id);
  state.favs = state.favs.includes(id)
    ? state.favs.filter((f) => f !== id)
    : [...state.favs, id];
  save(KEYS.favs, state.favs);
  render();
});

const refreshBtn = document.getElementById("refresh");

async function loadUsers(force = false) {
  const cached = force ? null : loadCache(KEYS.users);
  if (cached) {
    state.users = cached;
    render();
    showMessage(`${cached.length} users (from cache)`);
    return;
  }
  showMessage("Loading...");
  refreshBtn.disabled = true;
  try {
    state.users = await getUsers();
    saveCache(KEYS.users, state.users);
    render();
  } catch (err) {
    showMessage(err.message, true);
  } finally {
    refreshBtn.disabled = false;
  }
}

refreshBtn.addEventListener("click", () => loadUsers(true));
loadUsers();
