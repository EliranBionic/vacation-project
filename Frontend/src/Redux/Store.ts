import { configureStore } from "@reduxjs/toolkit";
import { VacationModel } from "../Models/VacationModel";
import { vacationSlice } from "../Redux/VacationSlice";
import { UserModel } from "../Models/UserModel";
import { userSlice } from "./UserSlice";

export type AppState = {
    vacations:VacationModel[];
    user:UserModel;
    
};

export const store = configureStore<AppState>({
    reducer: {
        vacations: vacationSlice.reducer,
        user: userSlice.reducer
    }
});