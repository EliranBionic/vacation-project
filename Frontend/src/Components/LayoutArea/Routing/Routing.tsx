import { Navigate, Route, Routes } from "react-router-dom";
import "./Routing.css";
import { Home } from "../../HomeArea/Home/Home";
import { About } from "../../AboutArea/About/About";
import { Login } from "../../UserArea/Login/Login";
import { Register } from "../../UserArea/Register/Register";
import { Vacations } from "../../VacationArea/Vacations/Vacations";
import { AddVacation } from "../../VacationArea/AddVacation/AddVacation";
import { VacationDetails } from "../../VacationArea/VacationDetails/VacationDetails";
import { EditVacation } from "../../VacationArea/EditVacation/EditVacation";
import { VacationLikes } from "../../VacationLikesGraph/VacationLikes";

export function Routing(): JSX.Element {
  return (
    <div className="Routing">
      <Routes>
        <Route path="/" element={<Navigate to="/home" />} />
        <Route path="/home" element={<Home />} />

        {/* Protected user routes */}
        <Route path="/vacations" element={<Vacations />} />

        {/* Admin-only routes */}
        <Route path="/edit-vacation/:vacId" element={<EditVacation />} />
        <Route path="/add-vacation" element={<AddVacation />} />
        <Route path="/vacation-details/:vacId" element={<VacationDetails />} />
        <Route path="/vacation-analytics" element={<VacationLikes />} />

        {/* Public routes */}
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </div>
  );
}
