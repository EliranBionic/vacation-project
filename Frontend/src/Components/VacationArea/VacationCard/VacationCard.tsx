import { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { VacationModel } from "../../../Models/VacationModel";
import { AppState } from "../../../Redux/Store";
import { UserModel } from "../../../Models/UserModel";
import { vacationService } from "../../../Services/VacationService";
import { notify } from "../../../Utils/Notify";
import "./VacationCard.css";

// VacationCard's props sent from the parent Component:
type VacationCardProps = {
    vacation: VacationModel;
    onLikeToggle: (vacationId: number, isLiked: boolean) => void;
};

export function VacationCard(props: VacationCardProps): JSX.Element {
    const navigate = useNavigate();
    const user = useSelector<AppState, UserModel>(store => store.user);

    // Add new state for like count
    const [likeCount, setLikeCount] = useState<number>(props.vacation.likeCount);
    const [isLiked, setIsLiked] = useState<boolean>(props.vacation.isLiking);

    function showDetails() {
        navigate("/vacation-details/" + props.vacation.id);
    }

    async function handleLikeClick(e: React.MouseEvent) {
        e.stopPropagation(); // Prevent card click when clicking like button
        try {
            if (isLiked) {
                await vacationService.unlikeVacation(props.vacation.id);
                setLikeCount(prev => prev - 1);
                setIsLiked(false);
                props.onLikeToggle(props.vacation.id, false);
                notify.success("Vacation unliked");
            } else {
                await vacationService.likeVacation(props.vacation.id);
                setLikeCount(prev => prev + 1);
                setIsLiked(true);
                props.onLikeToggle(props.vacation.id, true);
                notify.success("Vacation liked");
            }
        } catch (err: any) {
            notify.error(err);
        }
    }

    return (
        <div className="VacationCard" onClick={user?.roleId === 1 ? showDetails : undefined}>
            <div className="card-image">
                <img src={props.vacation.imageUrl} crossOrigin="anonymous" alt={props.vacation.destination} />
                {user?.roleId === 2 && (
                    <button
                        onClick={handleLikeClick}
                        className={`like-button ${isLiked ? 'liked' : ''}`}
                        aria-label={isLiked ? 'Unlike vacation' : 'Like vacation'}
                    >
                        {isLiked ? '❤️' : '🤍'}
                    </button>
                )}
            </div>

            <div className="card-content">
                <h3 className="destination">{props.vacation.destination}</h3>
                <p className="description">{props.vacation.description}</p>

                <div className="date-info">
                    <div className="date-item">
                        <span className="date-label">From:</span>
                        <span className="date-value">{new Date(props.vacation.fromDate).toLocaleDateString()}</span>
                    </div>
                    <div className="date-item">
                        <span className="date-label">To:</span>
                        <span className="date-value">{new Date(props.vacation.toDate).toLocaleDateString()}</span>
                    </div>
                </div>

                <div className="card-footer">
                    <div className="price">
                        <span className="price-label">Price:</span>
                        <span className="price-value">${props.vacation.price}</span>
                    </div>
                    <div className="likes">
                        <span className="likes-icon">👍</span>
                        <span className="likes-count">{likeCount || 0}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
