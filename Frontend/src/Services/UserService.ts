import axios from "axios";
import { jwtDecode } from "jwt-decode";
import { CredentialsModel } from "../Models/CredentialsModel";
import { UserModel } from "../Models/UserModel";
import { store } from "../Redux/Store";
import { userSlice } from "../Redux/UserSlice";
import { vacationSlice } from "../Redux/VacationSlice";
import { appConfig } from "../Utils/AppConfig";


class UserService {

    private expiredTokenTime(token: string): boolean {
        try {
            const expiredTime: any = jwtDecode(token).exp;
            const currentTime = Date.now() / 1000;
            return expiredTime < currentTime;
        }
        catch (err: any) {
            return true
        }
    }

    constructor() {

        const token = localStorage.getItem("token");
        if (!token || this.expiredTokenTime(token)){
            localStorage.removeItem("token");
            return;
        } 

        const userContainer = jwtDecode<{ user: UserModel }>(token);
        const dbUser = userContainer.user;

        const action = userSlice.actions.initUser(dbUser);
        store.dispatch(action);
    }

    // Register a new user 
    public async register(user: UserModel): Promise<void> {
        const response = await axios.post<string>(appConfig.registerUrl, user);

        const token = response.data;

        const userContainer = jwtDecode<{ user: UserModel }>(token);
        const dbUser = userContainer.user;

        const action = userSlice.actions.initUser(dbUser);
        store.dispatch(action);

        localStorage.setItem("token", token);
    }

    // Login an existing user
    public async login(credentials: CredentialsModel): Promise<void> {
        //send credentials to the backend
        const response = await axios.post<string>(appConfig.loginUrl, credentials);
        //extract jwt token from the response
        const token = response.data;
        // Extract dbuser from the token
        const userContainer = jwtDecode<{ user: UserModel }>(token);
        const dbUser = userContainer.user;
        // console.log(dbUser);
        //Dispatch dbUser to global state
        const action = userSlice.actions.initUser(dbUser);
        store.dispatch(action);
        //Save token in local storage:
        localStorage.setItem("token", token);
    }

    // Logout the user from the global state:
    public logout(): void {
        //remove user from global state
        const action = userSlice.actions.logoutUser();
        store.dispatch(action);
        //remove token from local storage
        localStorage.removeItem("token");

        const forgetAction = vacationSlice.actions.forgetVacation([]);
        store.dispatch(forgetAction);
    }
}

export const userService = new UserService();
