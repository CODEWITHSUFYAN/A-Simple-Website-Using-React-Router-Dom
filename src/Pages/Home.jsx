import React from 'react'
import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div className="home">
      <h1>Welcome to My Website</h1>
      <p>This is a simple React Router project with multiple pages.</p>
      <p>Use the navigation bar above to explore different sections.</p><br />
      <Link to="/about" className="home-btn">Learn More</Link>
    </div>
  )
}

export default Home