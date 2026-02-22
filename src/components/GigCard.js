import { Link } from "react-router-dom";

function GigCard({ gig }) {
  return (
    <div style={{
      border: "1px solid gray",
      padding: "10px",
      margin: "10px",
      borderRadius: "10px"
    }}>
      <h3>{gig.title}</h3>
      <p>{gig.description}</p>
      <Link to={`/gig/${gig._id}`}>View Details</Link>
    </div>
  );
}

export default GigCard;