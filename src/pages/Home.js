function Home() {
  return (
    <div className="home">

      <div className="hero">
        <h1>Welcome to Student Gig Marketplace</h1>
        <p>Find part-time gigs near your campus!</p>
        <button className="btn">Browse Gigs</button>
      </div>

      <div className="gigs">
        <h2>Featured Gigs</h2>

        <div className="gigs-container">
          <div className="card">
            <h3>🎉 Campus Event Helper</h3>
            <p>₹500 per day</p>
          </div>

          <div className="card">
            <h3>📚 Library Assistant</h3>
            <p>₹300 per hour</p>
          </div>

          <div className="card">
            <h3>✍️ Content Writer</h3>
            <p>₹800 per article</p>
          </div>
        </div>
      </div>

    </div>
  );
}

export default Home;