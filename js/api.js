const API = "https://jsonplaceholder.typicode.com";

export async function getUsers() {
  const res = await fetch(`${API}/users`);
  if (!res.ok) throw new Error(`Could not load users (HTTP ${res.status})`);
  const data = await res.json();
  return data.map((u) => ({
    id: u.id,
    name: u.name,
    email: u.email,
    city: u.address.city,
  }));
}
