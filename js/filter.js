// pure function: no DOM, no fetch, no localStorage
export function filterUsers(
  users,
  { search = "", favOnly = false, favs = [] } = {},
) {
  if (!Array.isArray(users)) throw new TypeError("users must be an array");
  const q = search.trim().toLowerCase();
  return users
    .filter((u) => u.name.toLowerCase().includes(q))
    .filter((u) => !favOnly || favs.includes(u.id));
}

export function sortUsers(users, key = "name") {
  return [...users].sort((a, b) => a[key].localeCompare(b[key]));
}
