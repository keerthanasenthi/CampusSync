import { Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from "chart.js";
import "../styles/analytics.css";

ChartJS.register(
  BarElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

function Analytics() {
  const barData = {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri"],
    datasets: [
      {
        label: "Attendance %",
        data: [80, 75, 90, 85, 70],
        backgroundColor: "#4f46e5"
      }
    ]
  };

  const pieData = {
    labels: ["Present", "Absent"],
    datasets: [
      {
        data: [75, 25],
        backgroundColor: ["#22c55e", "#ef4444"]
      }
    ]
  };

  return (
    <div className="analytics-page">
      <h1>Attendance Analytics</h1>

      <div className="chart-box">
        <h3>Weekly Attendance</h3>
        <Bar data={barData} />
      </div>

      <div className="chart-box">
        <h3>Overall Attendance</h3>
        <Pie data={pieData} />
      </div>
    </div>
  );
}

export default Analytics;
