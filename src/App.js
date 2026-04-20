import React, { useEffect, useState } from "react";
import EventCard from "./components/EventCard";
import "./App.css";

const locations = ["Mumbai", "Delhi", "Bangalore", "Chennai", "Hyderabad", "Pune", "Kolkata", "Jaipur"];
const dates = ["2025-04-10", "2025-03-20", "2025-05-01", "2025-03-15", "2025-04-22", "2025-06-10", "2025-03-05", "2025-07-18"];

const eventTitles = [
  "Beach Cleanup Drive",
  "Food Donation Camp",
  "Tree Plantation Event",
  "Blood Donation Camp",
  "Clothes Donation Drive",
  "Education for All Workshop",
  "Animal Rescue Volunteering",
  "Health Awareness Camp",
];

const eventBodies = [
  "Join us to clean the local beach and protect marine life.",
  "Help distribute food to underprivileged communities in need.",
  "Plant trees and contribute to a greener and cleaner future.",
  "Donate blood and help save lives across hospitals.",
  "Donate clothes and essentials for people in need.",
  "Teach basic skills and literacy to children in rural areas.",
  "Support the rescue and care of stray and injured animals.",
  "Spread awareness about hygiene, health and sanitation.",
];

function App() {
  const [events, setEvents] = useState([]);
  const [registered, setRegistered] = useState([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((res) => res.json())
      .then((data) => {
        const formatted = data.slice(0, 8).map((post, index) => ({
          id: post.id,
          title: eventTitles[index],
          body: eventBodies[index],
          location: locations[index],
          date: dates[index],
        }));
        setEvents(formatted);
      });
  }, []);

  const today = new Date();

  const filteredEvents = events
    .filter((event) =>
      event.title.toLowerCase().includes(search.toLowerCase())
    )
    .filter((event) => {
      const eventDate = new Date(event.date);
      if (filter === "upcoming") return eventDate >= today;
      if (filter === "past") return eventDate < today;
      return true;
    });

  return (
    <div className="app">
      <h1>NGO Event Explorer</h1>

      <p className="subtitle">
        Discover and register for social impact events
      </p>

      <h2>Registered Events: {registered.length}</h2>

      <input
        type="text"
        placeholder="Search events by title..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-box"
      />

      <div className="filter-buttons">
        <button
          className={`filter-btn ${filter === "all" ? "active" : ""}`}
          onClick={() => setFilter("all")}
        >
          All Events
        </button>
        <button
          className={`filter-btn ${filter === "upcoming" ? "active" : ""}`}
          onClick={() => setFilter("upcoming")}
        >
          Upcoming
        </button>
        <button
          className={`filter-btn ${filter === "past" ? "active" : ""}`}
          onClick={() => setFilter("past")}
        >
          Past
        </button>
      </div>

      <div className="events-container">
        {filteredEvents.length === 0 ? (
          <p className="no-events">No events found.</p>
        ) : (
          filteredEvents.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              registered={registered}
              setRegistered={setRegistered}
            />
          ))
        )}
      </div>
    </div>
  );
}

export default App;