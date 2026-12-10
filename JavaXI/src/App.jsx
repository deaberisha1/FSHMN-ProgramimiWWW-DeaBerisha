import React, { useState } from "react";
import { activities } from "./data.js";
import ActivityCard from "./ActivityCard.jsx";
import FilterBar from "./FilterBar.jsx";

export default function App() {
  const [search, setSearch] = useState("");

  const filtered = activities.filter((a) =>
    a.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <header>
        <h1>Katalogu i aktiviteteve</h1>
      </header>
      <main>
        <FilterBar search={search} onSearchChange={setSearch} />
        <p>{filtered.length} rezultate</p>
        {filtered.length === 0 ? (
          <p className="muted">Asnjë aktivitet nuk u gjet.</p>
        ) : (
          <div className="grid">
            {filtered.map((activity) => (
              <ActivityCard key={activity.id} activity={activity} />
            ))}
          </div>
        )}
      </main>
    </>
  );
}
