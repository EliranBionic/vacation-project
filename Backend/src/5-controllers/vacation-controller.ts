import express, { NextFunction, Request, Response } from "express";
import { vacationService } from "../4-services/vacation-service";
import { VacationModel } from "../3-models/vacation-model";
import { StatusCode } from "../3-models/enums";
import { securityMiddleware } from "../6-middleware/security-middleware";
import { fileSaver } from "uploaded-file-saver";
import { cyber } from "../2-utils/cyber";
class VacationController {
    public readonly router = express.Router();

    public constructor() {
        this.router.get("/api/vacations/", securityMiddleware.validateToken, this.getAllVacations);

        // this.router.get("/api/vacations/:id", this.getVacations);
        // this.router.get("/api/vacations/", this.getVacations);
        this.router.get("/api/vacations-by-id/:id", this.getOneVacation);
        this.router.get("/api/vacations/stats", securityMiddleware.validateToken, securityMiddleware.validateAdmin, this.getVacationStats);
        this.router.post("/api/vacations/", securityMiddleware.validateToken, securityMiddleware.validateAdmin, this.addVacation);
        this.router.put("/api/vacations/:id", securityMiddleware.validateToken, securityMiddleware.validateAdmin, this.updateVacation);
        this.router.delete("/api/vacations/:id", securityMiddleware.validateToken, securityMiddleware.validateAdmin, this.deleteVacation);
        this.router.get("/api/vacations/images/:imageName", this.getImageFile);

        //Likes

        this.router.post("/api/vacations/like/:id", securityMiddleware.validateToken, this.likeVacation);
        this.router.delete("/api/vacations/like/:id", securityMiddleware.validateToken, this.unlikeVacation);

        this.router.get("/api/vacations/likes/:id", securityMiddleware.validateToken, this.vacationLikesCount);
    }
    // Get all vacations
    private async getAllVacations(request: Request, response: Response, next: NextFunction) {
        try {
            const token = request.headers?.authorization?.substring(7); // Remove "Bearer " prefix
            const user = cyber.getUserFromToken(token);
            console.log("Client requested all vacations...");
            const vacations = await vacationService.getVacations(user.id);
            response.json(vacations);
        } catch (err: any) {
            next(err);
        }
    }
    // Get one vacation
    private async getOneVacation(request: Request, response: Response, next: NextFunction) {
        try {
            const id = +request.params.id;
            const vacation = await vacationService.getOneVacation(id);
            response.json(vacation);
        } catch (err: any) {
            next(err);
        }
    }

    // Add vacation
    private async addVacation(request: Request, response: Response, next: NextFunction) {
        try {
            request.body.image = request.files?.image;
            const vacation = new VacationModel(request.body);
            const dbVacation = await vacationService.addVacation(vacation);
            response.status(StatusCode.Created).json(dbVacation);
        } catch (err: any) {
            next(err);
        }
    }

    // Update vacation
    private async updateVacation(request: Request, response: Response, next: NextFunction) {
        try {
            request.body.id = +request.params.id;
            request.body.image = request.files?.image;
            const vacation = new VacationModel(request.body);
            const dbVacation = await vacationService.updateVacation(vacation);
            response.json(dbVacation);
        } catch (err: any) {
            next(err);
        }
    }
    // Delete vacation
    private async deleteVacation(request: Request, response: Response, next: NextFunction) {
        try {
            const id = +request.params.id;
            await vacationService.deleteVacation(id);
            response.status(StatusCode.NoContent).json();
        } catch (err: any) {
            next(err);
        }
    }

    // Get image file:
    private async getImageFile(request: Request, response: Response, next: NextFunction) {
        try {
            const imageName = request.params.imageName;
            const imagePath = fileSaver.getFilePath(imageName);
            response.sendFile(imagePath);
        } catch (err: any) {
            next(err);
        }
    }

    // Likes
    private async likeVacation(request: Request, response: Response, next: NextFunction) {
        try {
            const vacationId = +request.params.id;
            const token = request.headers?.authorization?.substring(7); // Remove "Bearer " prefix
            const user = cyber.getUserFromToken(token);

            await vacationService.likeVacation(vacationId, user.id);
            response.status(StatusCode.Created).json();
        } catch (err: any) {
            next(err);
        }
    }
    private async unlikeVacation(request: Request, response: Response, next: NextFunction) {
        try {
            const vacationId = +request.params.id;
            const token = request.headers?.authorization?.substring(7); // Remove "Bearer " prefix
            const user = cyber.getUserFromToken(token);
            await vacationService.unlikeVacation(vacationId, user.id);
            response.status(StatusCode.NoContent).json({ message: "Vacation unliked successfully" });
        } catch (err: any) {
            next(err);
        }
    }


    // Get vacation likes count
    private async vacationLikesCount(request: Request, response: Response, next: NextFunction) {
        try {
            const vacationId = +request.params.id;
            const likesCount = await vacationService.getVacationLikesCount(
                vacationId
            );
            response.json({ likesCount });
        } catch (err: any) {
            next(err);
        }
    }

    // Get vacation statistics for admin
    private async getVacationStats(request: Request, response: Response, next: NextFunction) {
        try {
            console.log("Client requested vacation statistics...");
            const vacations = await vacationService.getVacationStats();
            response.json(vacations);
        } catch (err: any) {
            next(err);
        }
    }
}
export const vacationController = new VacationController();
