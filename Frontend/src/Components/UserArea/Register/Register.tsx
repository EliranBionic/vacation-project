import { useForm } from "react-hook-form";
import { useTitle } from "../../../Utils/UseTitle";
import "./Register.css";
import { UserModel } from "../../../Models/UserModel";
import { useNavigate } from "react-router-dom";
import { notify } from "../../../Utils/Notify";
import { userService } from "../../../Services/UserService";
import { NavLink } from "react-router-dom";

export function Register(): JSX.Element {

    useTitle("Register");

    const { register, handleSubmit } = useForm<UserModel>();
    const navigate = useNavigate();

    async function send(user: UserModel) {
        try {
            await userService.register(user);
            notify.success("Welcome to our site " + user.firstName);
            navigate("/vacations");
        }
        catch (err: any) {
            notify.error(err);
        }
    }

    return (
        <div className="Register">
            <h2>Register</h2>
            <form onSubmit={handleSubmit(send)}>
                <label>First Name:</label>
                <input type="text" {...register("firstName", { required: true })} minLength={2} maxLength={100} required/>
                <label>Last Name:</label>
                <input type="text" {...register("lastName", { required: true })} minLength={2} maxLength={100} required/>
                <label>Email:</label>
                <input type="email" {...register("email", { required: true })} required/>
                <label>Password:</label>
                <input type="password" {...register("password", { required: true })} minLength={4}  required/>
                <button>Register</button>
            </form>
            <p>Already have an account?  <NavLink to="/login">Login</NavLink></p>

        </div>
    );
}
