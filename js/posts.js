const API = "https://jsonplaceholder.typicode.com";

export async function getPosts(userId) {
  const res = await fetch(`${API}/posts?userId=${userId}`);
  if (!res.ok) throw new Error(`Could not load posts (HTTP ${res.status})`);
  return res.json();
}
