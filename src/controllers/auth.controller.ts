import { NextFunction, Request, Response } from "express";

import { ITokenPayload } from "../interfaces/token.interface.js";
import { ISignIn, IUser } from "../interfaces/user.interface.js";
import { authService } from "../services/auth.service.js";
import { emailService } from "../services/email.service.js";
import { EmailTypeEnum } from "../enums/email-type.enum.js";
import { configs } from "../configs/config.js";

class AuthController {
    public async signUp(req: Request, res: Response, next: NextFunction) {
        try {
            const dto = req.body as IUser;
            const result = await authService.signUp(dto);
            res.status(201).json(result);
        } catch (e) {
            next(e);
        }
    }

    public async signIn(req: Request, res: Response, next: NextFunction) {
        try {
            const dto = req.body as ISignIn;
            const result = await authService.signIn(dto);
            res.status(201).json(result);
        } catch (e) {
            next(e);
        }
    }

    public async refresh(req: Request, res: Response, next: NextFunction) {
        try {
            const token = res.locals.refreshToken as string;
            const jwtPayload = res.locals.jwtPayload as ITokenPayload;

            const result = await authService.refresh(token, jwtPayload);
            res.status(201).json(result);
        } catch (e) {
            next(e);
        }
    }
    public async logout(req: Request, res: Response, next: NextFunction) {
        try {
            const refreshToken = res.locals.refreshToken as string;

            await authService.logout(refreshToken);

            res.sendStatus(204);
        } catch (e) {
            next(e);
        }
    }
    public async logoutAll(req: Request, res: Response, next: NextFunction) {
        try {
            const jwtPayload = res.locals.jwtPayload as ITokenPayload;

            await authService.logoutAll(jwtPayload.userId);

            res.sendStatus(204);
        } catch (e) {
            next(e);
        }
    }
    public async sendTestEmail(
        req: Request,
        res: Response,
        next: NextFunction,
    ) {
        try {
            const { email } = req.body;
            await emailService.sendMail(EmailTypeEnum.WELCOME, email, {
                name: "Volodymyr",
            });
            res.status(200).json({ message: "Лист успішно відправлено!" });
        } catch (e) {
            next(e);
        }
    }
}

export const authController = new AuthController();
