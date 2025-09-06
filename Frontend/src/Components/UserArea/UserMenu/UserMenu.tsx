import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";
import { UserModel } from "../../../Models/UserModel";
import { AppState } from "../../../Redux/Store";
import { userService } from "../../../Services/UserService";
import { notify } from "../../../Utils/Notify";
import "./UserMenu.css";
import loginIcon from "../../../assets/Images/login-icon.png";

export function UserMenu(): JSX.Element {
    const user = useSelector<AppState, UserModel>(store => store.user);

    function logMeOut() {
        userService.logout();
        notify.success("Bye bye");
    }

    return (
        <div className="UserMenu">
            <img src={loginIcon} alt="User" className="user-icon" />
            {/*Non Logged-In User: */}
            {!user && <div>
                <span>Hello Guest | </span>
                <NavLink to="/login">Login</NavLink>
                <span> | </span>
                <NavLink to="/register">Register</NavLink>
            </div>
            }

            {/* Logged-In User: */}
            {user && <div>
                <span>Hello, {user.firstName} {user.lastName} | </span>
                <NavLink to="/home" onClick={logMeOut}>Logout</NavLink>
            </div>}
        </div>
    );
}
