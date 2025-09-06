import { useEffect, useState } from "react";
import { VacationLikesGraph } from "./VacationLikesGraph";
import { VacationModel } from "../../Models/VacationModel";
import { vacationService } from "../../Services/VacationService";
import "./VacationLikes.css";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { AppState } from "../../Redux/Store";
import { UserModel } from "../../Models/UserModel";
import { notify } from "../../Utils/Notify";
import { useTitle } from "../../Utils/UseTitle";

export const VacationLikes = () => {
  const [vacations, setVacations] = useState<VacationModel[]>([]);
  const user = useSelector<AppState, UserModel>((store) => store.user);
  const navigate = useNavigate();
  useTitle("Vacation Analytics");

  // Protection logic - check if user is admin
  useEffect(() => {
    if (!user) {
      notify.error("You must be logged in to view vacation analytics.");
      navigate("/home");
      return;
    }

    if (user.roleId !== 1) {
      notify.error("You are not authorized to view vacation analytics.");
      navigate("/home");
      return;
    }
  }, [user, navigate]);

  useEffect(() => {
    const fetchVacations = async () => {
      if (user?.roleId === 1) {
        try {
          const vacationsData = await vacationService.getVacationStats();
          setVacations(vacationsData);
        } catch (error) {
          console.error("Error fetching vacations:", error);
        }
      }
    };

    fetchVacations();
  }, [user]);

  const exportToCSV = () => {
    // Create CSV headers
    const headers = ["Destination", "Number of Likes"];

    // Create CSV rows
    const csvData = vacations.map((vacation) => [
      vacation.destination,
      vacation.likeCount.toString(),
    ]);

    // Combine headers and data
    const csvContent = [headers, ...csvData]
      .map((row) => row.map((field) => `"${field}"`).join(","))
      .join("\n");

    // Create blob and download
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);

    link.setAttribute("href", url);
    link.setAttribute(
      "download",
      `vacation-likes-${new Date().toISOString().split("T")[0]}.csv`
    );
    link.style.visibility = "hidden";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Only render if user is authorized
  if (!user || user.roleId !== 1) {
    return null;
  }

  return (
    <div className="admin-page">
      {/* Export Button */}
      <button onClick={exportToCSV} className="export-button">
        Export CSV
      </button>

      <div className="admin-graph-section">
        <h2>Vacation Likes Analytics</h2>
        <VacationLikesGraph />
      </div>
    </div>
  );
};
