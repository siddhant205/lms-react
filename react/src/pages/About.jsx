import React from "react";

function About() {
  return (
    <div className="page">
      <h1>About This LMS</h1>
      <p>
        This is a Learning Management System (LMS) built using React, CSS and basic frontend tools.
        It provides a platform where users can explore courses, learn new skills and interact with content.
      </p>

      <h2>How It Works</h2>
      <p>
        The application is a Single Page Application (SPA) powered by React. Navigation is handled using React Router,
        allowing seamless transitions without reloading the page.
      </p>

      <h2>Project Structure</h2>
      <ul>
        <li>Components: Reusable UI elements like Navbar</li>
        <li>Pages: Home, About, Contact</li>
        <li>Routing: Managed using react-router-dom</li>
      </ul>

      <h2>Under the Hood</h2>
      <p>
        React uses a virtual DOM to efficiently update UI. When state changes, React updates only necessary parts,
        improving performance.
      </p>

      <p>
        This frontend can later be connected to a backend API for real data like courses, users, and authentication.
      </p>
   </div>
  );
}

export default About;