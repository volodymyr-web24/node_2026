import * as bcrypt from "bcrypt";
class PasswordService {
    async hashPassword(password) {
        return await bcrypt.hash(password, 10);
    }
    async comparePassword(password, hashedPassword) {
        return await bcrypt.compare(password, hashedPassword);
    }
}
export const passwordService = new PasswordService();
//# sourceMappingURL=password.service.js.map