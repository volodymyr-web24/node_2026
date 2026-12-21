import { PickRequired } from "./pick-required.type.js";
import { EmailPayloadCombined } from "./email-payload-combined.type.js";

type EmailTypeToPayload = {
    welcome: PickRequired<EmailPayloadCombined, "name">;
    "forgot-password": PickRequired<EmailPayloadCombined, "name" | "email">;
    "old-visit": PickRequired<EmailPayloadCombined, "email">;
    logout: PickRequired<EmailPayloadCombined, "email">;
};
export default EmailTypeToPayload;
