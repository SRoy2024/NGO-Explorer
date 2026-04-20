import React from "react";

function EventCard({ event, registered, setRegistered }) {
  const isRegistered = registered.includes(event.id);

  return (
    <div className="card">
      <h3>{event.title}</h3>
      <p className="event-location">📍 {event.location}</p>
      <p className="event-date">📅 {event.date}</p>
      <p className="event-body">{event.body}</p>

      {isRegistered ? (
        <button className="btn registered" disabled>
          Registered ✅
        </button>
      ) : (
        <button
          className="btn"
          onClick={() => setRegistered((prev) => [...prev, event.id])}
        >
          Register
        </button>
      )}
    </div>
  );
}

export default EventCard;