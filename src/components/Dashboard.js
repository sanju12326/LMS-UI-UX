import Sidebar from "../components/sidebar";
import Header from "../components/Header";
import StatsCard from "../components/statscard";
import ChartSection from "../components/chartSection";
import Activity from "../components/Activity";
import Courses from "../components/courses";
import UsersTable from "../components/usersTable";

function Dashboard() {
  return (
    <div className="d-flex">
      <Sidebar />
      <div className="flex-grow-1">
        <Header />

        <div className="container mt-3">
          <div className="row">
            <StatsCard title="Users" value="2847" />
          </div>

          <ChartSection />
          <Activity />
          <Courses />
          <UsersTable />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;