import { Router } from "express";

import { commonMiddleware } from "../middlewares/common.middleware.js";
import { authController } from "../controllers/auth.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import {
    createUserValidator,
    signInValidator,
} from "../validations/user.validate.js";

const router = Router();

router.post(
    "/sign-up",
    commonMiddleware.isBodyValid(createUserValidator),
    authController.signUp,
);

router.post("/send-email", authController.sendTestEmail);

router.post(
    "/sign-in",
    commonMiddleware.isBodyValid(signInValidator),
    authController.signIn,
);

router.post(
    "/refresh",
    authMiddleware.checkRefreshToken,
    authController.refresh,
);
router.post("/logout", authMiddleware.checkAccessToken, authController.logout);
router.post(
    "/logout-all",
    authMiddleware.checkAccessToken,
    authController.logoutAll,
);

export const authRouter = router;
