import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { UserModel } from "../../../Models/UserModel";
import { VacationModel } from "../../../Models/VacationModel";
import { AppState } from "../../../Redux/Store";
import { vacationService } from "../../../Services/VacationService";
import { notify } from "../../../Utils/Notify";
import { useTitle } from "../../../Utils/UseTitle";
import "./EditVacation.css";

export function EditVacation(): JSX.Element {
    useTitle("Edit Vacation");

    const params = useParams();
    const id = +params.vacId;
    const { register, handleSubmit, setValue } = useForm<VacationModel>();
    const user = useSelector<AppState, UserModel>(store => store.user);
    const navigate = useNavigate();
    const [imagePreview, setImagePreview] = useState<string>("");
    
   
    const formatDateForInput = (dateString: string) => {     
        if (!dateString) return "";
        // Parse the date and format it directly without timezone conversion
        const date = new Date(dateString);
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');

        return `${year}-${month}-${day}`;
    };

    useEffect(() => {
        // Check user role when component mounts
        if (user?.roleId !== 1) {
            notify.error("You are not authorized to edit vacations.");
            navigate("/vacations");
            return;
        }

        vacationService.getOneVacation(id)
            .then(vacation => {
                setValue("destination", vacation.destination);
                setValue("description", vacation.description);
                setValue("fromDate", formatDateForInput(vacation.fromDate));
                setValue("toDate", formatDateForInput(vacation.toDate));
                setValue("imageUrl", vacation.imageUrl);
                setValue("price", vacation.price);
                setImagePreview(vacation.imageUrl); // Set initial image preview
            })
            .catch(err => notify.error(err));
    }, [user]);

    function handleImageChange(e: React.ChangeEvent<HTMLInputElement>) {
        if (e.target.files?.[0]) {
            const file = e.target.files[0];
            const reader = new FileReader();
            reader.onloadend = () => setImagePreview(reader.result as string);
            reader.readAsDataURL(file);
        }
    }

    async function send(vacation: VacationModel) {
        try {
            vacation.id = id;
            vacation.image = (vacation.image as unknown as FileList)[0];
            await vacationService.updateVacation(vacation);
            notify.success("Vacation updated");
            navigate("/vacations");
        }
        catch (err: any) {
            notify.error(err);
        }
    }

    return (
        <div className="EditVacation">
            {user?.roleId === 1 ? (<div>
                <h2>Edit Vacation</h2>
                <form onSubmit={handleSubmit(send)}>
                    <label>Destination:</label>
                    <input type="text" {...register("destination")} required minLength={2} maxLength={1000} />

                    <label>Description:</label>
                    <textarea {...register("description")} required style={{ resize: "none", width: "100%", height: "100px" }} />
                    <br />
                    <label>From Date:</label>
                    <input type="date" {...register("fromDate")} required />
                    <label>To Date:</label>
                    <input type="date" {...register("toDate")} required  />


                    <label>Price:</label>
                    <input type="number" {...register("price")} required min="0" max="10000" step="0.01" />


                    <label>Image:</label>
                    <input
                        type="file"
                        accept="image/*"
                        {...register("image")}
                        onChange={handleImageChange}
                    />

                    {imagePreview && (
                        <div className="image-preview">
                            <img
                                src={imagePreview}
                                alt="Vacation preview"
                                style={{ maxWidth: "200px", marginTop: "10px" }}
                            />
                        </div>
                    )}

                    <button>Update</button>
                    <button type="button" onClick={() => navigate("/vacations")}>Cancel</button>
                </form>
            </div>) : <p>You are not authorized</p>}

        </div>
    );
}
