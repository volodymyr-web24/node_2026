// import nodemailer, { Transporter } from "nodemailer";
// import hbs from "nodemailer-express-handlebars";
// import path from "path";
// import { configs } from "../configs/config.js";
// import { EmailTypeEnum } from "../enums/email-type.enum.js";
// import EmailTypeToPayload from "../types/email-type-to-payload.type.js";
// import { emailConstants } from "../constants/email.constant.js";
//
// class EmailService {
//     private transporter: Transporter;
//
//     constructor() {
//         console.log(
//             "SMTP CHECK:",
//             configs.SMTP_EMAIL,
//             Boolean(configs.SMTP_PASSWORD),
//         );
//         this.transporter = nodemailer.createTransport({
//             service: "gmail",
//             auth: {
//                 user: configs.SMTP_EMAIL,
//                 pass: configs.SMTP_PASSWORD,
//             },
//         });
//
//         const hbsOptions = {
//             viewEngine: {
//                 extname: ".hbs",
//                 defaultLayout: "main",
//                 layoutsDir: path.join(
//                     process.cwd(),
//                     "src",
//                     "templates",
//                     "layouts",
//                 ),
//                 partialsDir: path.join(
//                     process.cwd(),
//                     "src",
//                     "templates",
//                     "partials",
//                 ),
//             },
//             viewPath: path.join(process.cwd(), "src", "templates", "views"),
//             extName: ".hbs",
//         };
//
//         this.transporter.use("compile", hbs(hbsOptions));
//     }
//
//     public async sendMail<T extends EmailTypeEnum>(
//         type: T,
//         to: string,
//         context: EmailTypeToPayload[T],
//     ): Promise<void> {
//         const { subject, template } = emailConstants[type];
//
//         const options = {
//             from: `"node_2026" <${configs.SMTP_EMAIL}>`,
//             to,
//             subject,
//             template,
//             context,
//         };
//         await this.transporter.sendMail(options);
//     }
// }
//
// export const emailService = new EmailService();

import nodemailer, { Transporter } from "nodemailer";
import hbs from "nodemailer-express-handlebars";
import path from "path";
import { configs } from "../configs/config.js";
import { EmailTypeEnum } from "../enums/email-type.enum.js";
import EmailTypeToPayload from "../types/email-type-to-payload.type.js";
import { emailConstants } from "../constants/email.constant.js";

class EmailService {
    private transporter: Transporter;

    constructor() {
        this.transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: configs.SMTP_EMAIL,
                pass: configs.SMTP_PASSWORD,
            },
        });

        const hbsOptions = {
            viewEngine: {
                extname: ".hbs",
                defaultLayout: "main",
                layoutsDir: path.join(
                    process.cwd(),
                    "src",
                    "templates",
                    "layouts",
                ),
                partialsDir: path.join(
                    process.cwd(),
                    "src",
                    "templates",
                    "partials",
                ),
            },
            viewPath: path.join(process.cwd(), "src", "templates", "views"),
            extName: ".hbs",
        };

        this.transporter.use("compile", hbs(hbsOptions));
    }

    public async sendMail<T extends EmailTypeEnum>(
        type: T,
        to: string,
        context: EmailTypeToPayload[T],
    ): Promise<void> {
        console.log("1. ПОЧАТОК ВІДПРАВКИ НА:", to);
        const { subject, template } = emailConstants[type];

        const options = {
            from: `"node_2026" <${configs.SMTP_EMAIL}>`,
            to,
            subject,
            template,
            context,
        };
        const info = await this.transporter.sendMail(options);
        console.log("2. ЛИСТ ПРИЙНЯТО GMAIL! ID:", info.messageId);
    }
}

export const emailService = new EmailService();
