import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { VacationModel } from "../Models/VacationModel";


//  This slice is responsible for managing the vacations state in the Redux store. It includes actions to initialize the vacations and to add a vacation.
//  The vacations state is an array of VacationModel objects, which represent the vacations in the application.

//1. INIT VACATIONS: This action is used to initialize the vacations state in the Redux store. It takes an array of VacationModel objects as payload and sets the state to this array.
export function initVacations(_currentState: VacationModel[], action: PayloadAction<VacationModel[]>): VacationModel[] {
    // Sort vacations by fromDate before setting state
    return action.payload.sort((a, b) =>
        new Date(a.fromDate).getTime() - new Date(b.fromDate).getTime()
    );
}

//2. ADD VACATION: This action is used to add a new vacation to the vacations state. It takes a VacationModel object as payload and adds it to the existing state.
export function addVacation(currentState: VacationModel[], action: PayloadAction<VacationModel>): VacationModel[] {

    const vacationToAdd = action.payload;
    const newState = [...currentState];
    newState.push(vacationToAdd);
    return newState;
}

//3. UPDATE VACATION: This action is used to update an existing vacation in the vacations state. It takes a VacationModel object as payload and updates the corresponding vacation in the state.

export function updateVacation(currentState: VacationModel[], action: PayloadAction<VacationModel>): VacationModel[] {
    const vacationToUpdate = action.payload;
    const newState = [...currentState];
    const index = newState.findIndex(v => v.id === vacationToUpdate.id);
    newState[index] = vacationToUpdate;
    return newState;
}

//4. DELETE VACATION: This action is used to delete a vacation from the vacations state. It takes a number (the vacation ID) as payload and removes the corresponding vacation from the state.
export function deleteVacation(currentState: VacationModel[], action: PayloadAction<number>): VacationModel[] {
    const idToDelete = action.payload;
    const newState = [...currentState];
    const index = newState.findIndex(v => v.id === idToDelete);
    newState.splice(index, 1); //DELETE !!!
    return newState; // return new state

}








export function forgetVacation(currentState: VacationModel[], action: PayloadAction<VacationModel[]>): VacationModel[] {
    const vacationToForget = action.payload;
    const newState = vacationToForget;
    return newState;
}




// Update the reducers:
export const vacationSlice = createSlice({
    name: "vacations",
    initialState: [],
    reducers: {
        initVacations,
        addVacation,
        updateVacation,
        deleteVacation,
        forgetVacation



    }
});