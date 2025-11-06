import React from "react";
import { Link } from "react-router-dom";

const About = () => {
  return (
    <div className="about">
      <h1>About Page</h1>
      <p>This is the About page of our website.</p><br />
      <Link to="/" className="home-btn">Go Back Home</Link>
    </div>
  );
};

export default About;
