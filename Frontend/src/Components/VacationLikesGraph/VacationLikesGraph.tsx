import { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { VacationModel } from "../../Models/VacationModel";
import { vacationService } from "../../Services/VacationService";
import "./VacationLikesGraph.css";

// Register ChartJS components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export const VacationLikesGraph = () => {
  const [vacations, setVacations] = useState<VacationModel[]>([]);

  useEffect(() => {
    const fetchVacations = async () => {
      try {
        const vacationsData = await vacationService.getVacationStats();
        setVacations(vacationsData);
      } catch (error) {
        console.error("Error fetching vacations:", error);
      }
    };

    fetchVacations();
  }, []);

  const chartData = {
    labels: vacations.map((v) => v.destination),
    datasets: [
      {
        label: "Number of Likes",
        data: vacations.map((v) => v.likeCount),
        backgroundColor: "rgba(75, 192, 192, 0.6)",
        borderColor: "rgba(75, 192, 192, 1)",
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    resizeDelay: 0,
    plugins: {
      legend: {
        position: "top" as const,
      },
      title: {
        display: true,
        text: "Vacation Destinations Likes Distribution",
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          stepSize: 1,
        },
      },
    },
  };

  return (
    <div className="vacation-graph-container">
      <div className="vacation-graph-content">
        <Bar data={chartData} options={options} />
      </div>
    </div>
  );
};
