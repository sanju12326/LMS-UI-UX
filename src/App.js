import "./App.css";
import Sidebar from "./components/sidebar";
import StatsCard from "./components/statscard";
import ProgressCard from "./components/ProgressCard";
import Header from "./components/Header";
import CourseCard from "./components/courseCard";
import Chart from "./components/chart";
import { Routes, Route } from "react-router-dom";
import CourseDetails from "./components/CourseDetails";
import EditCourse from "./components/EditCourse";

function App() {

  const courses = [
    { title: "React Development", progress: 70, status: "Active" },
    { title: "JavaScript Basics", progress: 50, status: "Ongoing" },
    { title: "Full Stack MERN", progress: 30, status: "Pending" }
  ];

  return (
    <Routes>

      {/* ================= DASHBOARD PAGE ================= */}
      <Route path="/" element={
        <div style={{ display: "flex" }}>
          
          {/* Sidebar */}
          <Sidebar />

          {/* Main Content */}
          <div style={{ padding: "20px", flex: 1 }}>

            <h1>Admin Dashboard</h1>

            {/* Header */}
            <Header />

            {/* Stats Cards */}
            <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
              <StatsCard title="Total Users" value="2847" />
              <StatsCard title="Internships" value="384" />
              <StatsCard title="Organizations" value="127" />
              <StatsCard title="Completion" value="68%" />
            </div>

            {/* Progress */}
            <ProgressCard />

            {/* Chart */}
            <Chart />

            {/* Courses */}
            <h2 style={{ marginTop: "20px" }}>Courses / Programs</h2>

            {courses.map((course, index) => (
              <CourseCard
                key={index}
                title={course.title}
                progress={course.progress}
                status={course.status}
              />
            ))}

          </div>
        </div>
      } />

      {/* ================= COURSE DETAILS PAGE ================= */}
      <Route path="/course" element={<CourseDetails />} />

    </Routes>
  );
}

export default App;