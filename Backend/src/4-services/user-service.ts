import { OkPacketParams } from "mysql2";
import { dal } from "../2-utils/dal";
import { UserModel } from "../3-models/user-model";
import { RoleModel } from "../3-models/role-model";
import { CredentialsModel } from "../3-models/credentials-model";
import { ClientError } from "../3-models/client-error";
import { VacationModel } from "../3-models/vacation-model";
import Joi from "joi";
import { cyber } from "../2-utils/cyber";
import { StatusCode } from "../3-models/enums";

class UserService {

    public async register(user: UserModel): Promise<string> {

        // Joi Validation:
        const validationSchema = Joi.object({
            id: Joi.number().optional(),
            firstName: Joi.string().min(2).max(20).required(),
            lastName: Joi.string().min(2).max(20).required(),
            email: Joi.string().email().required(),
            password: Joi.string().min(4).required(),
            roleId: Joi.number().optional()
        });

        const validationResult = validationSchema.validate(user, { abortEarly: false });
        if (validationResult.error) {
            const error = new ClientError(400, validationResult.error.message);
            throw error;
        }
        // Check if email already exists:
        // Create SQL:
        const sqlCheck = `SELECT COUNT(*) as count FROM users WHERE email = ?`;
        const paramsCheck = [user.email];
        const result = await dal.execute(sqlCheck, paramsCheck) as { count: number }[];
        if (result[0].count > 0) {
            const error = new ClientError(StatusCode.BadRequest, "Email already exists.");
            throw error;
        }

        // Hash password:
        user.password = cyber.hash(user.password);

        //Create SQL:
        const sql = `insert into users (firstName, lastName, email, password, roleId) values (?, ?, ?, ?, ?)`;
        const values = [user.firstName, user.lastName, user.email, user.password, RoleModel.User];

        const info: OkPacketParams = await dal.execute(sql, values) as OkPacketParams;

        user.id = info.insertId;

        // Create token:
        const token = cyber.getNewToken(user);
        return token;
    }

    public async login(credentials: CredentialsModel): Promise<string> {
        // Joi Validation:
        const validationSchema = Joi.object({
            email: Joi.string().email().required(),
            password: Joi.string().min(4).required(),
        });

        const validationResult = validationSchema.validate(credentials, { abortEarly: false });
        if (validationResult.error) {
            const error = new ClientError(400, validationResult.error.message);
            throw error;
        }

        // Hash password:
        credentials.password = cyber.hash(credentials.password);

        // Create SQL:
        const sql = "select * from users where email = ? and password = ?";
        const values = [credentials.email, credentials.password];

        //Execute 
        const users = await dal.execute(sql, values) as UserModel[];
        const user = users[0];


        if (!user) throw new ClientError(StatusCode.Unauthorized, "Email or password is incorrect.");

        // Create token:
        const token = cyber.getNewToken(user);
        return token;
    }
}

export const userService = new UserService();