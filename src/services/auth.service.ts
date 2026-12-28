import { ISignIn, IUser } from "../interfaces/user.interface.js";
import { ITokenPair, ITokenPayload } from "../interfaces/token.interface.js";
import { passwordService } from "./password.service.js";
import { userRepository } from "../repositories/user.repositories.js";
import { tokenService } from "./token.service.js";
import { ApiError } from "../errors/api.errors.js";
import { tokenRepository } from "../repositories/token.repository.js";
import { emailService } from "./email.service.js";
import { EmailTypeEnum } from "../enums/email-type.enum.js";

class AuthService {
    public async signUp(
        dto: Partial<IUser>,
    ): Promise<{ user: IUser; tokens: ITokenPair }> {
        await this.isEmailExistOrThrow(dto.email);
        const password = await passwordService.hashPassword(dto.password);
        const user = await userRepository.create({ ...dto, password });

        const tokens = tokenService.generateTokens({
            userId: user._id,
            role: user.role,
        });
        await tokenRepository.create({ ...tokens, _userId: user._id });
        await emailService.sendMail(EmailTypeEnum.WELCOME, user.email, {
            name: user.name,
        });

        return { user, tokens };
    }

    public async signIn(
        dto: ISignIn,
    ): Promise<{ user: IUser; tokens: ITokenPair }> {
        const user = await userRepository.getByEmail(dto.email);
        if (!user) {
            throw new ApiError("User not found", 404);
        }

        const isPasswordCorrect = await passwordService.comparePassword(
            dto.password,
            user.password,
        );
        if (!isPasswordCorrect) {
            throw new ApiError("Invalid credentials", 401);
        }

        const tokens = tokenService.generateTokens({
            userId: user._id,
            role: user.role,
        });
        await tokenRepository.create({ ...tokens, _userId: user._id });
        return { user, tokens };
    }

    public async refresh(
        refreshToken: string,
        jwtPayload: ITokenPayload,
    ): Promise<ITokenPair> {
        await tokenRepository.deleteByRefreshToken(refreshToken);

        const tokens = tokenService.generateTokens({
            userId: jwtPayload.userId,
            role: jwtPayload.role,
        });

        await tokenRepository.create({
            ...tokens,
            _userId: jwtPayload.userId,
        });

        return tokens;
    }

    private async isEmailExistOrThrow(email: string): Promise<void> {
        const user = await userRepository.getByEmail(email);
        if (user) {
            throw new ApiError("Email already exists", 409);
        }
    }

    public async logout(refreshToken: string): Promise<void> {
        await tokenRepository.deleteByRefreshToken(refreshToken);
    }
    public async logoutAll(userId: string): Promise<void> {
        const user = await userRepository.getById(userId);

        if (!user) {
            throw new ApiError("User not found", 404);
        }

        await tokenRepository.deleteAllByUserId(userId);

        try {
            await emailService.sendMail(EmailTypeEnum.LOGOUT, user.email, {
                name: user.name,
            });
        } catch (error) {
            console.error("Failed to send logout email:", error);
        }
    }
}
export const authService = new AuthService();
