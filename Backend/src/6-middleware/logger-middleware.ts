import express, { Request, Response, NextFunction } from "express";

class LoggerMiddleware {

    // Pass-Through Middleware (logging request on the console):
    public logRequests(request: Request, response: Response, next: NextFunction): void {

        console.log(`Method: ${request.method}, Route: ${request.originalUrl}`);

        // Demo for generating some stupid error: 
        if(request.originalUrl.endsWith("/666")) {
            const err = new Error("666 is forbidden!");
            next(err); // Going directly to catch-all middleware.
            return;
        }

        next(); // Going directly to the next middleware.
    }

}

export const loggerMiddleware = new LoggerMiddleware();

