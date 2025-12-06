import { useState } from "react";
import courses from "./data/courses.json";
import SearchBar from "./components/SearchBar";
import CourseCard from "./components/CourseCard";
import ApiQuote from "./components/ApiQuote";

function App() {
  const [searchTerm, setSearchTerm] = useState("");

  const filtered = courses.filter(c =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ width: "80%", margin: "auto", paddingTop: "40px" }}>
      <h1>Course Finder</h1>

      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      {filtered.map(course => (
        <CourseCard key={course.id} course={course} />
      ))}

      <ApiQuote />
    </div>
  );
}

export default App;
