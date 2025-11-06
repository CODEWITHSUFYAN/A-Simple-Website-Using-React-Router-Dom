import React from "react";
import { Link } from "react-router-dom";

const Contact = () => {
  return (
    <div className="contact">
      <h1>Contact Page</h1>
      <p>
        You can contact me at my gmail : <b>sufiyanazeem5@gamil.com</b>.</p><br />
        <Link to="/" className="home-btn">Go Back Home</Link>
    </div>
  );
};

export default Contact;
