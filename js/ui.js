const list = document.getElementById("list");
const msg = document.getElementById("msg");

export function showMessage(text, isError = false) {
  msg.textContent = text;
  msg.style.color = isError ? "crimson" : "gray";
}

function make(tag, text, className = "") {
  const el = document.createElement(tag);
  el.textContent = text;
  el.className = className;
  return el;
}

export function renderUsers(users, favs, openId, posts) {
  list.innerHTML = "";
  showMessage(users.length ? `${users.length} users` : "No users found");
  for (const u of users) {
    const li = make("li", "");
    li.dataset.id = u.id;
    li.append(
      make("button", favs.includes(u.id) ? "★" : "☆", "fav"),
      make("button", u.name, "name"),
      make("span", ` - ${u.email} (${u.city})`),
    );
    if (u.id === openId) {
      const titles = make("ul", "");
      const items = posts ? posts.map((p) => p.title) : ["Loading posts..."];
      titles.append(...items.map((t) => make("li", t)));
      li.append(titles);
    }
    list.append(li);
  }
}
