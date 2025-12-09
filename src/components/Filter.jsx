import React, { useState } from "react";

const usersData = [
  { id: 1, name: "Alice", age: 25 },
  { id: 2, name: "Bob", age: 30 },
  { id: 3, name: "Charlie", age: 22 },
  { id: 4, name: "David", age: 28 },
];

const FilterSortExample = () => {
  const [search, setSearch] = useState("");
  const [sortOrder, setSortOrder] = useState("asc"); 


  const filteredUsers = usersData.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  const sortedUsers = [...filteredUsers].sort((a, b) => {
    if (sortOrder === "asc") return a.age - b.age;
    else return b.age - a.age;
  });

  return (
    <div style={{ padding: 20 }}>
      <h2>Filter & Sort Example</h2>

      <input
        type="text"
        placeholder="Search name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ marginRight: 10 }}
      />

      {/* Sort Buttons */}
      <button onClick={() => setSortOrder("asc")}>Sort by Age ↑</button>
      <button onClick={() => setSortOrder("desc")}>Sort by Age ↓</button>

      {/* Display Filtered + Sorted Data */}
      <ul>
        {sortedUsers.map((user) => (
          <li key={user.id}>
            {user.name} — {user.age} years
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FilterSortExample;
