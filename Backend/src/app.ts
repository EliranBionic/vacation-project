import cors from "cors";
import express,{Request} from 'express';
import { vacationController } from './5-controllers/vacation-controller';

import { request } from 'http';
import requestIp from 'request-ip';
import rateLimit from 'express-rate-limit';
import fileUpload from "express-fileupload";
import { fileSaver } from "uploaded-file-saver";
import path from "path";
import { userController } from "./5-controllers/user-controller";
import { securityMiddleware } from "./6-middleware/security-middleware";
import { errorMiddleware } from "./6-middleware/error-middleware";


class App {
    public readonly server = express(); // public for testing

public start(): void {

    this.server.use(rateLimit({
        windowMs:1000,
        limit:25,
        skip:(request:Request)=> request.originalUrl.startsWith("/api/vacations/images/")
    }));

this.server.use(cors());

this.server.use(express.json());

this.server.use(fileUpload());

this.server.use(securityMiddleware.preventXssAttack);

this.server.use(requestIp.mw());

fileSaver.config(path.join(__dirname,"1-assets","images"));

// const server = express();

// server.use(express.json());

this.server.use("/",vacationController.router);
this.server.use("/",userController.router);

this.server.use(errorMiddleware.routeNotFound);
this.server.use(errorMiddleware.catchAll);

// connect controller
this.server.use("/", vacationController.router);
this.server.listen(4000, ()=> console.log("listening on http://localhost:4000"));
}}
export const app = new App(); // exporting for testing
app.start();