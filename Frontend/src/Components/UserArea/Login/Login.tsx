import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { CredentialsModel } from "../../../Models/CredentialsModel";
import { store } from "../../../Redux/Store";
import { userService } from "../../../Services/UserService";
import { notify } from "../../../Utils/Notify";
import "./Login.css";
import { useTitle } from "../../../Utils/UseTitle";
import { NavLink } from "react-router-dom";

export function Login(): JSX.Element {
    useTitle("Login");

    const { register, handleSubmit } = useForm<CredentialsModel>();
    const navigate = useNavigate();

    async function send(credentials: CredentialsModel) {
        try {
            await userService.login(credentials);
            notify.success("Welcome back " + store.getState().user.firstName);
            navigate("/vacations");

        } catch (err: any) {
            notify.error(err);
        }
    }

    return (

        <div className="Login">
            <form onSubmit={handleSubmit(send)}>
                <label>Email: </label>
                <input type="email" {...register("email")} required />
                <label>Password: </label>
                <input type="password" {...register("password") } minLength={4}  required />

                <button>Login</button>
                <p>Don't have an account? <NavLink to="/register">Register</NavLink></p>

            </form>
        </div>
    );
}
