import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { UserModel } from "../../../Models/UserModel";
import { VacationModel } from "../../../Models/VacationModel";
import { AppState } from "../../../Redux/Store";
import { vacationService } from "../../../Services/VacationService";
import { notify } from "../../../Utils/Notify";
import { useTitle } from "../../../Utils/UseTitle";
import "./AddVacation.css";

export function AddVacation(): JSX.Element {
    useTitle("Add Vacation");

    const { register, handleSubmit, watch } = useForm<VacationModel>();
    const [imagePreview, setImagePreview] = useState<string>("");
    const user = useSelector<AppState, UserModel>(store => store.user);
    const navigate = useNavigate();

    // Get today's date in YYYY-MM-DD format
    const today = new Date().toISOString().split('T')[0];
    
    // Watch the fromDate value to dynamically update toDate min
    const fromDate = watch("fromDate");

    useEffect(() => {
        if (user?.roleId !== 1) {
            notify.error("You are not authorized to add vacations.");
            navigate("/vacations");
            return;
        }
    }, [user, navigate]);

    async function send(vacation: VacationModel) {
        try {
            // Validate dates before sending
            const fromDateObj = new Date(vacation.fromDate);
            const toDateObj = new Date(vacation.toDate);
            const todayDate = new Date();
            
            // Reset time to compare only dates
            todayDate.setHours(0, 0, 0, 0);
            fromDateObj.setHours(0, 0, 0, 0);
            toDateObj.setHours(0, 0, 0, 0);

            if (fromDateObj < todayDate) {
                notify.error("From date cannot be in the past.");
                return;
            }

            if (toDateObj < todayDate) {
                notify.error("To date cannot be in the past.");
                return;
            }

            if (toDateObj < fromDateObj) {
                notify.error("To date cannot be earlier than from date.");
                return;
            }

            vacation.image = (vacation.image as unknown as FileList)[0]; // Extract First item of the given FileList. 
            await vacationService.addVacation(vacation);
            // dispatch(vacationSlice.actions.addVacation(vacation));
            notify.success("Vacation added successfully");
            navigate("/vacations");
        } catch (err: any) {
            notify.error(err);
        }
    }

    function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
        if (e.target.files?.[0]) {
            const file = e.target.files[0];
            const reader = new FileReader();
            reader.onloadend = () => setImagePreview(reader.result as string);
            reader.readAsDataURL(file);
        }
    }

    return (
        <div className="AddVacation">
            {user?.roleId === 1 ? (
                <div>
                    <form onSubmit={handleSubmit(send)}>

                        <label>Destination:</label>
                        <input type="text" {...register("destination")} required />

                        <label>Description:</label>
                        <input type="text" {...register("description")} required />

                        <label>From Date:</label>
                        <input type="date" {...register("fromDate")} min={today} required />

                        <label>To Date:</label>
                        <input 
                            type="date" 
                            {...register("toDate")} 
                            min={fromDate || today} 
                            required 
                        />

                        <label>Price:</label>
                        <input type="number" step="0.01" {...register("price")} required min={0} max={10000} />

                        <label>Image:</label>
                        <input type="file" accept="image/*" {...register("image")} onChange={handleImageChange} required />

                        {imagePreview && (
                            <div className="image-preview">
                                <img
                                    src={imagePreview}
                                    alt="Vacation preview"
                                    style={{ maxWidth: "200px", marginTop: "10px" }}
                                />
                            </div>
                        )}

                        <button>Add</button>

                    </form>
                </div>
            ) : null}
        </div>
    );
}
