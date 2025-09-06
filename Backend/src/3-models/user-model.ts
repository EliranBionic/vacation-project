import Joi from "joi";
import { RoleModel } from "./role-model";

export class UserModel {
    public id: number;
    public firstName: string;
    public lastName: string;
    public email: string;
    public password: string;
    public roleId:RoleModel;

    public constructor(user: UserModel) {
        this.id = user.id;
        this.firstName = user.firstName;
        this.lastName = user.lastName;
        this.email = user.email;
        this.password = user.password;
        this.roleId = user.roleId || RoleModel.User; // Default to User if not provided


    }

    // Joi Validation:
    public static validationSchema = Joi.object({
        id: Joi.number().optional(),
        firstName: Joi.string().min(2).max(20).required(),
        lastName: Joi.string().min(2).max(20).required(),
        email: Joi.string().email().required(),
        password: Joi.string().min(4).required(),
    });
    
} 
