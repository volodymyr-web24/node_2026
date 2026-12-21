import { EmailTypeEnum } from "../enums/email-type.enum.js";

export const emailConstants: Record<
    EmailTypeEnum,
    {
        subject: string;
        template: string;
    }
> = {
    [EmailTypeEnum.WELCOME]: {
        subject: "Welcome to our platform",
        template: "welcome",
    },
    [EmailTypeEnum.FORGOT_PASSWORD]: {
        subject: "Forgot password",
        template: "forgot-password",
    },
    [EmailTypeEnum.OLD_VISIT]: {
        subject: "Old visit",
        template: "old-visit",
    },
    [EmailTypeEnum.LOGOUT]: {
        subject: "Logout from all devices",
        template: "logout",
    },
};
