export default function CourseCard({ course }) {
  return (
    <div style={{ padding: "15px", border: "1px solid #ddd", margin: "10px 0" }}>
      <h3>{course.name}</h3>
      <p>Category: {course.category}</p>
    </div>
  );
}
