import { useNavigate, useParams } from "react-router-dom";
import { useTitle } from "../../../Utils/UseTitle";
import "./VacationDetails.css";
import { useEffect, useState } from "react";
import { VacationModel } from "../../../Models/VacationModel";
import { vacationService } from "../../../Services/VacationService";
import { notify } from "../../../Utils/Notify";
import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";
import { AppState } from "../../../Redux/Store";
import { UserModel } from "../../../Models/UserModel";

export function VacationDetails(): JSX.Element {
    useTitle("Vacation Details");

    const params = useParams();
    const id = +params.vacId;
    const user = useSelector<AppState, UserModel>((store) => store.user);
    const [vacation, setVacation] = useState<VacationModel>();
    const navigate = useNavigate();

    // Protection logic - check if user is admin
    useEffect(() => {
        if (!user) {
            notify.error("You must be logged in to view vacation details.");
            navigate("/home");
            return;
        }

        if (user.roleId !== 1) {
            notify.error("You are not authorized to view vacation details.");
            navigate("/home");
            return;
        }
    }, [user, navigate]);

    // Get Vacation From The Backend To Show a perfect example of full stack integration
    useEffect(() => {
        if (user?.roleId === 1) {
            vacationService
                .getOneVacation(id)
                .then((vacation) => setVacation(vacation))
                .catch((err) => notify.error(err));
        }
    }, [user, id]);

    // Delete current vacation
    async function deleteMe() {
        try {
            const sure = confirm("Are you sure you want to delete this vacation?");
            //if not sure, do nothing
            if (!sure) return;
            //if sure, delete the vacation
            await vacationService.deleteVacation(vacation.id);
            notify.success("Vacation deleted successfully!");
            //then navigate to the vacations page
            navigate("/vacations");
        } catch (err: any) {
            notify.error(err);
        }
    }

    // Only render if user is authorized
    if (!user || user.roleId !== 1) {
        return null;
    }

    return (
        <div className="VacationDetails">
            <h2>{vacation?.destination}</h2>

            <div className="vacation-info">
                <div className="info-card">
                    <h3>📅 From: {new Date(vacation?.fromDate).toLocaleDateString()}</h3>
                </div>
                <div className="info-card">
                    <h3>📅 To: {new Date(vacation?.toDate).toLocaleDateString()}</h3>
                </div>
            </div>

            <h3 className="price">💰 ${vacation?.price}</h3>

            <img src={vacation?.imageUrl} crossOrigin="anonymous" alt={vacation?.destination} />

            <h3 className="description">📝 {vacation?.description}</h3>

            <div className="actions">
                <NavLink to="/vacations">🏠 Back to Vacations</NavLink>
                <span>|</span>
                <NavLink to={"/edit-vacation/" + vacation?.id}>✏️ Edit Vacation</NavLink>
                <span>|</span>
                <NavLink to="#" onClick={deleteMe}>
                    🗑️ Delete
                </NavLink>
            </div>
        </div>
    );
}
