import jwt, { SignOptions } from 'jsonwebtoken';
import { UserModel } from '../3-models/user-model';
import { RoleModel } from '../3-models/role-model';
import crypto from 'crypto';
import { appConfig } from './app-config';

class Cyber {
    public getNewToken(user: UserModel): string {
        delete user.password;

        const payload = { user };
        const options: SignOptions = { expiresIn: '10h' };
        const token = jwt.sign(payload, "TheAmazingClassOf4578-86", options);
        return token;
    }

    public validateToken(token: string): boolean {

        try {
            if (!token) return false;
            jwt.verify(token, "TheAmazingClassOf4578-86");
            return true;
        } catch (err: any) {
            // console.log(err.message);
            return false;
        }
    }
    public validateAdmin(token: string): boolean {
        const payload = jwt.decode(token) as { user: UserModel };
        const user = payload.user;
        return user.roleId === RoleModel.Admin
    }
    public hash(plainText: string): string {
        const hashedText = crypto.createHmac("sha512", appConfig.hashSalt).update(plainText).digest("hex");
        return hashedText;
    }

    public validateUser(token: string): boolean {
        const payload = jwt.decode(token) as { user: UserModel };
        const user = payload.user;
        return user.roleId === RoleModel.User
    }

    public getUserFromToken(token:string): UserModel {
        const payload = jwt.decode(token) as { user: UserModel };
       
        
        const user = payload.user;
        return user;
    }


}

export const cyber = new Cyber();