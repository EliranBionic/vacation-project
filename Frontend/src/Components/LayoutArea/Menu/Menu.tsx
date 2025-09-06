import { NavLink } from "react-router-dom";
import "./Menu.css";
import { useSelector } from "react-redux";
import { AppState } from "../../../Redux/Store";
import { UserModel } from "../../../Models/UserModel";

export function Menu(): JSX.Element {
  const user = useSelector<AppState, UserModel>((store) => store.user);

  return (
    <div className="Menu">
      <NavLink to="/home">Home</NavLink>

      {user && <NavLink to="/vacations">Vacations</NavLink>}

      <NavLink to="/about">About</NavLink>

      {user?.roleId === 1 && (
        <>
          <NavLink to="/add-vacation">Add Vacation</NavLink>
          <NavLink to="/vacation-analytics">Vacation Analytics</NavLink>
        </>
      )}
    </div>
  );
}
