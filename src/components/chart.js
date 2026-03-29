import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

function Chart() {
  const data = {
    labels: ["Users", "Internships", "Courses", "Completed"],
    datasets: [
      {
        label: "Dashboard Data",
        data: [2847, 384, 120, 68],
        backgroundColor: "orange"
      }
    ]
  };

  return (
    <div style={{width: "500px", marginTop: "20px"}}>
      <Bar data={data} />
    </div>
  );
}

export default Chart;