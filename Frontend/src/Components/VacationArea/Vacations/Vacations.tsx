import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { UserModel } from "../../../Models/UserModel";
import { VacationModel } from "../../../Models/VacationModel";
import { AppState } from "../../../Redux/Store";
import { vacationSlice } from "../../../Redux/VacationSlice";
import { vacationService } from "../../../Services/VacationService";
import { notify } from "../../../Utils/Notify";
import { useTitle } from "../../../Utils/UseTitle";
import { VacationCard } from "../VacationCard/VacationCard";
import "./Vacations.css";
import { useNavigate } from "react-router-dom";

export function Vacations(): JSX.Element {
    useTitle("Vacations");

    vacationSlice.actions.forgetVacation();

    const user = useSelector<AppState, UserModel>(store => store.user);
    const [vacations, setVacations] = useState<VacationModel[]>([]);
    const [originalVacations, setOriginalVacations] = useState<VacationModel[]>([]);
    const [currentPage, setCurrentPage] = useState<number>(() => {
        // Get page from localStorage or default to 1
        const savedPage = localStorage.getItem('vacationsCurrentPage');
        return savedPage ? parseInt(savedPage) : 1;
    });
    const [activeFilter, setActiveFilter] = useState<string>(() => {
        // Get filter from localStorage or default to 'all'
        return localStorage.getItem('vacationsActiveFilter') || 'all';
    });
    const navigate = useNavigate();

    // Define the number of vacations to display per page
    const VACATIONS_PER_PAGE = 9;

    useEffect(() => {
        if (!user) {
            navigate("/login");
            return;
        }
        vacationService.getAllVacations(user.id)
            .then(vacations => {
                setOriginalVacations(vacations);
                // Apply the saved filter
                applyFilter(vacations, activeFilter);
            })
            .catch(err => notify.error(err));
    }, [user]);

    // Save current page to localStorage whenever it changes
    useEffect(() => {
        localStorage.setItem('vacationsCurrentPage', currentPage.toString());
    }, [currentPage]);

    // Save active filter to localStorage whenever it changes
    useEffect(() => {
        localStorage.setItem('vacationsActiveFilter', activeFilter);
    }, [activeFilter]);

    function applyFilter(vacationsToFilter: VacationModel[], filterType: string): void {
        let filteredVacations: VacationModel[];

        switch (filterType) {
            case 'liked':
                filteredVacations = vacationsToFilter.filter(v => v.isLiking);
                break;
            case 'future':
                const today = new Date();
                filteredVacations = vacationsToFilter.filter(v => {
                    const fromDate = new Date(v.fromDate);
                    return fromDate > today;
                });
                break;
            case 'current':
                const currentDate = new Date();
                filteredVacations = vacationsToFilter.filter(v => {
                    const fromDate = new Date(v.fromDate);
                    const toDate = new Date(v.toDate);
                    return fromDate <= currentDate && currentDate <= toDate;
                });
                break;
            default:
                filteredVacations = vacationsToFilter;
        }

        setVacations(filteredVacations);
        setCurrentPage(1); // Reset to first page when filter changes
    }

    function showAllVacations(): void {
        setActiveFilter('all');
        applyFilter(originalVacations, 'all');
    }

    function showLikedVacations(): void {
        setActiveFilter('liked');
        applyFilter(originalVacations, 'liked');
    }

    function showFutureVacations(): void {
        setActiveFilter('future');
        applyFilter(originalVacations, 'future');
    }

    function showCurrentVacations(): void {
        setActiveFilter('current');
        applyFilter(originalVacations, 'current');
    }

    const updateVacationLikeStatus = (vacationId: number, isLiked: boolean) => {
        const updateVacations = (prevVacations: VacationModel[]) =>
            prevVacations.map(vacation => {
                if (vacation.id === vacationId) {
                    const newLikeCount = isLiked ? vacation.likeCount + 1 : vacation.likeCount - 1;
                    return {
                        ...vacation,
                        isLiking: isLiked,
                        likeCount: newLikeCount
                    };
                }
                return vacation;
            });

        setVacations(updateVacations);
        setOriginalVacations(updateVacations);
    };

    // Pagination logic
    const totalPages = Math.ceil(vacations.length / VACATIONS_PER_PAGE);
    const startIndex = (currentPage - 1) * VACATIONS_PER_PAGE;
    const endIndex = startIndex + VACATIONS_PER_PAGE;
    const currentVacations = vacations.slice(startIndex, endIndex);

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
        // Scroll to top when page changes
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="Vacations">
            <div className="filter-container">
                <button
                    className={`filter-button ${activeFilter === 'all' ? 'active' : ''}`}
                    onClick={showAllVacations}>
                    Show All Vacations
                </button>
                {user?.roleId === 2 && (
                    <button
                        className={`filter-button ${activeFilter === 'liked' ? 'active' : ''}`}
                        onClick={showLikedVacations}>
                        Show Liked Vacations
                    </button>
                )}
                <button
                    className={`filter-button ${activeFilter === 'future' ? 'active' : ''}`}
                    onClick={showFutureVacations}>
                    Show Future Vacations
                </button>
                <button
                    className={`filter-button ${activeFilter === 'current' ? 'active' : ''}`}
                    onClick={showCurrentVacations}>
                    Show Current Vacations
                </button>
            </div>

            <div className="vacations-grid">
                {currentVacations.map(v => (
                    <VacationCard
                        key={v.id}
                        vacation={v}
                        onLikeToggle={updateVacationLikeStatus}
                    />
                ))}
            </div>

            {totalPages > 1 && (
                <div className="pagination-container">
                    <button
                        className="pagination-btn prev"
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                    >
                        ← Previous
                    </button>

                    <div className="pagination-numbers">
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                            <button
                                key={page}
                                className={`pagination-number ${currentPage === page ? 'active' : ''}`}
                                onClick={() => handlePageChange(page)}
                            >
                                {page}
                            </button>
                        ))}
                    </div>

                    <button
                        className="pagination-btn next"
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                    >
                        Next →
                    </button>
                </div>
            )}

            <div className="pagination-info">
                Showing {startIndex + 1}-{Math.min(endIndex, vacations.length)} of {vacations.length} vacations
            </div>
        </div>
    );
}
