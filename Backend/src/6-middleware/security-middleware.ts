import { Request, Response, NextFunction } from "express";
import { cyber } from "../2-utils/cyber";
import { ClientError } from "../3-models/client-error";
import { StatusCode } from "../3-models/enums";
import striptags from "striptags";

class SecurityMiddleware {

    public validateToken(request: Request, response: Response, next: NextFunction): void {
        const header = request.headers.authorization;        
        const token = header?.substring(7);
        if (!cyber.validateToken(token)) {
            const err = new ClientError(StatusCode.Unauthorized, "You are not logged in.");
            next(err);
            return;
        }
        next();
    }

    public validateAdmin(request: Request, response: Response, next: NextFunction): void {
        const header = request.headers.authorization;
        const token = header?.substring(7);
        if(!cyber.validateAdmin(token)){
            const err = new ClientError(StatusCode.Forbidden,"You are not an admin.");
            next(err);
            return;
        }
        next();
    }

    
    public validateUser(request: Request, response: Response, next: NextFunction): void {
        const header = request.headers.authorization;
        const token = header?.substring(7);
        if(!cyber.validateToken(token)){
            const err = new ClientError(StatusCode.Forbidden,"You are not a user.");
            next(err);
            return;
        }
        next();
    }
    
    public preventXssAttack(request: Request, response: Response, next: NextFunction): void {
        for (const prop in request.body) {
            const value = request.body[prop];
            if (typeof value === "string") {
                request.body[prop] = striptags(value);
            }
        }
        next();
    }
    
}
export const securityMiddleware = new SecurityMiddleware();