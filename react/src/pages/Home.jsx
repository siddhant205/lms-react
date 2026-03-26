import React from "react";

const courses = [
  { title: "React Basics", desc: "Learn fundamentals of React." },
  { title: "JavaScript Mastery", desc: "Deep dive into JS concepts." },
  { title: "CSS Design", desc: "Modern UI styling techniques." },
  { title: "Data Structures", desc: "Core DSA concepts." },
  { title: "Web Development", desc: "Full stack basics." },
  { title: "Discover Authors", desc: "Top instructors & creators." },
  { title: "Library Picks", desc: "Recommended learning paths." },
  { title: "UI/UX Design", desc: "Design better interfaces." }
];

function Home() {
  return (
    <div className="page">
      <h1 className="heading">Explore Courses</h1>
      <div className="card-container">
        {courses.map((item, index) => (
          <div key={index} className="card">
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;