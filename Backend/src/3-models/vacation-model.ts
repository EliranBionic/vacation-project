import { UploadedFile } from "express-fileupload";
import Joi from "../../node_modules/joi/lib/index";
import { ClientError } from "./client-error";
import { StatusCode } from "./enums";

export class VacationModel {
    public id: number;
    public destination: string;
    public description: string;
    public fromDate: string;
    public toDate: string;
    public image: UploadedFile;
    public imageUrl: string;
    public price: number;
    // public isLiked: boolean;
    // public likes: number;

    //Copy constructor:
    public constructor(vacation: VacationModel) {
        this.id = vacation.id;
        this.destination = vacation.destination;
        this.description = vacation.description;
        this.fromDate = vacation.fromDate;
        this.toDate = vacation.toDate;
        this.image = vacation.image;
        this.imageUrl = vacation.imageUrl;
        this.price = vacation.price;
        // this.likes = vacation.likes;
    }
    private static validationSchema = Joi.object({
        id: Joi.number().optional().integer().positive(),
        destination: Joi.string().min(2).max(100).required(),
        description: Joi.string().min(2).max(1000).required(),
        fromDate: Joi.string().required(),
        toDate: Joi.string().required(),
        image: Joi.object().optional(),
        imageUrl: Joi.string().optional().max(1000),
        price: Joi.number().required().min(0).max(10000)
    })

    public validate(): void {
        const result = VacationModel.validationSchema.validate(this);
        if (result.error) throw new ClientError(StatusCode.BadRequest, result.error.message);

    }
}
