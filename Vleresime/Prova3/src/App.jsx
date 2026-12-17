import React, { useState } from "react";
import { items } from "./data.js";
import { isValid, finalPrice } from "./logic.js";

function Card({ item, quantity }) {
  return <article className="card">
    <h2>{item.title}</h2>
    <p className="muted">Cmimi per njesi: {item.amount.toFixed(2)} €</p>
    <p>Cmimi perfundimtar: {finalPrice(item, quantity).toFixed(2)} €</p>
  </article>;
}

export default function App() {
  const [quantity, setQuantity] = useState("1");
  const ok = isValid(quantity);

  return <main>
    <h1>Kalkulatori i zbritjeve</h1>
    <label>Sasia <input type="number" step="any" value={quantity} onChange={(e) => setQuantity(e.target.value)} /></label>
    {!ok && <p className="error">Sasi e pavlefshme</p>}
    <div className="grid">
      {ok && items.map((item) => <Card key={item.id} item={item} quantity={Number(quantity)} />)}
    </div>
  </main>;
}
