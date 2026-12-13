import { userRepository } from "../repositories/user.repositories.js";
import { ApiError } from "../errors/api.errors.js";
class UserService {
    async getAll() {
        return await userRepository.getAll();
    }
    async getById(userId) {
        const user = await userRepository.getById(userId);
        if (!user) {
            throw new ApiError("User not found", 404);
        }
        return user;
    }
    async getByEmail(email) {
        return await userRepository.getByEmail(email);
    }
    async create(dto) {
        if (!dto.email) {
            throw new ApiError("Email is required", 400);
        }
        const existingUser = await userRepository.getByEmail(dto.email);
        if (existingUser) {
            throw new ApiError("Email already exists", 409);
        }
        return await userRepository.create(dto);
    }
    async updateById(userId, dto) {
        const user = await userRepository.getById(userId);
        if (!user) {
            throw new ApiError("User not found", 404);
        }
        const updatedUser = await userRepository.updateById(userId, dto);
        if (!updatedUser) {
            throw new ApiError("User not found", 404);
        }
        return updatedUser;
    }
    async deleteById(userId) {
        const user = await userRepository.deleteById(userId);
        if (!user) {
            throw new ApiError("User not found", 404);
        }
        return user;
    }
}
export const userService = new UserService();
//# sourceMappingURL=user.service.js.map