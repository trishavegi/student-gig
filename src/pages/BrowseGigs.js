import { useState, useEffect } from "react";

function BrowseGigs() {

  // Loading state
  const [loading, setLoading] = useState(true);

  // Gig data
  const [gigs] = useState([
    { _id: 1, title: "Math Tutor", location: "Hyderabad" },
    { _id: 2, title: "Delivery Helper", location: "Chennai" },
    { _id: 3, title: "Event Volunteer", location: "Hyderabad" }
  ]);

  // Location filter state
  const [location, setLocation] = useState("");

  // Simulate loading
  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 1500); // 1.5 seconds delay
  }, []);

  // Show loading screen
  if (loading) {
    return <h2>🔄 Loading gigs...</h2>;
  }

  return (
    <div>
      <h2>Browse Gigs</h2>

      {/* Location Dropdown */}
      <select onChange={(e) => setLocation(e.target.value)}>
        <option value="">All Locations</option>
        <option value="Hyderabad">Hyderabad</option>
        <option value="Chennai">Chennai</option>
      </select>

      {/* Gig List */}
      {gigs
        .filter(gig =>
          location ? gig.location === location : true
        )
        .map(gig => (
          <div
            key={gig._id}
            style={{
              border: "1px solid gray",
              padding: "10px",
              margin: "10px",
              borderRadius: "8px"
            }}
          >
            <h3>{gig.title}</h3>
            <p>Location: {gig.location}</p>
          </div>
        ))}
    </div>
  );
}

export default BrowseGigs;