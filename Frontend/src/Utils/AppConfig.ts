class AppConfig {

    public readonly vacationsUrl = "http://localhost:4000/api/vacations/";
    public readonly vacationsByIdUrl = "http://localhost:4000/api/vacations-by-id/";
    public readonly registerUrl = "http://localhost:4000/api/register/";
    public readonly loginUrl = "http://localhost:4000/api/login/";

    //when login in to aws replace localhost with following:
    // public readonly vacationsUrl = "http://1234:4000/api/vacations/";
    // public readonly vacationsByIdUrl = "http://1234:4000/api/vacations-by-id/";
    // public readonly registerUrl = "http://1234:4000/api/register/";
    // public readonly loginUrl = "http://1234:4000/api/login/";
}

export const appConfig = new AppConfig();
