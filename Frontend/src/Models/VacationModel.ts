export class VacationModel {
    public id: number; //Vacation ID
    public destination: string; // Destination of the Vacation
    public description: string; //Description info about the vaction
    public fromDate: string;
    public toDate: string;
    public price: number;
    public imageUrl: string;
    public image: File;

    public likeCount: number;
    public isLiking: boolean;
}

