import React from "react";

export default function ActivityCard({ activity }) {
  return (
    <div className="card">
      <h3>{activity.title}</h3>
      <p className="muted">{activity.category}</p>
      <p>Çmimi: {activity.price} €</p>
      <p>Vende: {activity.places}</p>
    </div>
  );
}
