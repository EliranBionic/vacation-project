import  Joi  from "joi"
import { ClientError } from "./client-error";
import { StatusCode } from "./enums";

export class LikeModel {
    public userId: number;
    public vacationId: number;

    //Copy constructor:
    public constructor(like: LikeModel) {
        this.userId = like.userId;
        this.vacationId = like.vacationId;
    }
    // Joi Validation:
    public static validationSchema = Joi.object({
        userId: Joi.number().integer().required().positive(),
        vacationId: Joi.number().integer().required().positive()
    });

    public validate():void {
        const result = LikeModel.validationSchema.validate(this);
        if (result.error) throw new ClientError(StatusCode.BadRequest,result.error.message);
    }

}