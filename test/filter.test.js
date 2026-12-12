import { test } from "node:test";
import assert from "node:assert/strict";
import { filterUsers } from "../js/filter.js";

const users = [
  { id: 1, name: "Leanne Graham" },
  { id: 2, name: "Ervin Howell" },
];

test("search is case-insensitive", () => {
  const result = filterUsers(users, { search: "ERVIN" });
  assert.deepEqual(
    result.map((u) => u.id),
    [2],
  );
});
test("favorites only keeps saved ids", () => {
  const result = filterUsers(users, { favOnly: true, favs: [1] });
  assert.deepEqual(
    result.map((u) => u.id),
    [1],
  );
});
test("empty list gives an empty array", () => {
  assert.deepEqual(filterUsers([]), []);
});
test("throws if users is not an array", () => {
  assert.throws(() => filterUsers(null), TypeError);
});
