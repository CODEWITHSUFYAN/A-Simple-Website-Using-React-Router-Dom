import React from "react";
import { Link } from "react-router-dom";


const NotFound = () => {
  return (
    <div className="notfound">
      <div className="notfound-card">
        <h1>404</h1>
        <h2>Page Not Found</h2>
        <p>Sorry, the page you're looking for doesn't exist.</p>
        <Link to="/" className="home-btn">Go Back Home</Link>
      </div>
    </div>
  );
};

export default NotFound;
