import axios, { AxiosRequestConfig } from "axios";
import { VacationModel } from "../Models/VacationModel";
import { store } from "../Redux/Store";
import { vacationSlice } from "../Redux/VacationSlice";
import { appConfig } from "../Utils/AppConfig";

// get --> get data from server
// post --> add new data to server
// put --> update full existing data in server
// patch --> update partial existing data in server
// delete --> delete existing data from server
class VacationService {
  // public async getAllVacations(): Promise<VacationModel[]> {
  //     // if we have vacations at the global state - return those vacations
  //     if (store.getState().vacations.length > 0) return store.getState().vacations;

  //     // get vacation array from the Backend. <VacationModel[]> describes the type returns from the server.
  //     const response = await axios.get<VacationModel[]>(appConfig.vacationsUrl);

  //     //Extract vacation array from the response:
  //     const vacations = response.data;

  //     // Save the vacations to the global state Redux:
  //     //const action = {type: "vacations/initVacations", payload: vacations};
  //     const action = vacationSlice.actions.initVacations(vacations);
  //     store.dispatch(action);
  //     return vacations;
  // }
  public async getAllVacations(id: number): Promise<VacationModel[]> {
    // if we have vacations at the global state - return those vacations
    if (store.getState().vacations.length > 0)
      return store.getState().vacations;

    // get vacation array from the Backend with user-specific data
    const response = await axios.get<VacationModel[]>(appConfig.vacationsUrl);

    //Extract vacation array from the response:
    const vacations = response.data;

    // Save the vacations to the global state Redux:
    const action = vacationSlice.actions.initVacations(vacations);
    store.dispatch(action);
    return vacations;
  }

  public async getOneVacation(id: number): Promise<VacationModel> {
    const vacation = store.getState().vacations.find((v) => v.id === id);
    if (vacation) return vacation;
    const response = await axios.get<VacationModel>(
      appConfig.vacationsByIdUrl + id
    );
    const dbVacation = response.data;
    return dbVacation;
  }

  public async addVacation(vacation: VacationModel): Promise<void> {
    const user = store.getState().user;
    const userId = user?.id;

    const headers = { "Content-Type": "multipart/form-data" };
    const response = await axios.post<VacationModel>(
      appConfig.vacationsUrl,
      vacation,
      { headers }
    );

    // Get current vacations from store
    const currentVacations = store.getState().vacations;

    // Add new vacation and sort by fromDate
    const sortedVacations = [...currentVacations, response.data].sort(
      (a, b) => new Date(a.fromDate).getTime() - new Date(b.fromDate).getTime()
    );

    // Dispatch the sorted vacations array
    const action = vacationSlice.actions.initVacations(sortedVacations);
    store.dispatch(action);

    // Update local state with sorted vacations
    this.getAllVacations(userId);
  }

  public async updateVacation(vacation: VacationModel): Promise<void> {
    const config: AxiosRequestConfig = {
      headers: { "Content-Type": "multipart/form-data" },
    };
    const response = await axios.put<VacationModel>(
      appConfig.vacationsUrl + vacation.id,
      vacation,
      config
    );
    // Dispatch update action right after successful API call
    const action = vacationSlice.actions.updateVacation(response.data);
    store.dispatch(action);
  }

  public async deleteVacation(id: number): Promise<void> {
    await axios.delete(appConfig.vacationsUrl + id);
    // Dispatch delete action right after successful API call
    const action = vacationSlice.actions.deleteVacation(id);
    store.dispatch(action);
  }

// Like and unlike vacation methods  
  public async likeVacation(id: number): Promise<void> {
    const response = await axios.post(appConfig.vacationsUrl + "like/" + id);
    if (response.status !== 201) throw new Error("Error liking vacation");

  }

  public async unlikeVacation(id: number): Promise<void> {
    const response = await axios.delete(appConfig.vacationsUrl + "like/" + id);
    if (response.status !== 204) throw new Error("Error unliking vacation");

    // No need to dispatch here since we'll do it in the component
  }

  public async getVacationLikesCount(id: number): Promise<number> {
    const response = await axios.get<{ likesCount: number }>(
      appConfig.vacationsUrl + "likes/" + id
    );
    return response.data.likesCount;
  }

  public forgetVacation(): void {
    const action = vacationSlice.actions.forgetVacation();
    store.dispatch(action);
  }

  // Get vacation statistics for admin (no user ID required)
  public async getVacationStats(): Promise<VacationModel[]> {
    const response = await axios.get<VacationModel[]>(
      appConfig.vacationsUrl + "stats"
    );
    return response.data;
  }
}

export const vacationService = new VacationService();
