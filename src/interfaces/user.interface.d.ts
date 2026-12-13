import { RoleEnum } from "../../dist/enums/role.enum.js";
export interface IUser {
    _id?: string;
    name: string;
    email: string;
    password: string;
    age: number;
    status: boolean;
    role: RoleEnum;
    isVerified: boolean;
    isDeleted: boolean;
    phone?: string;
    avatar?: string;
    createdAt?: Date;
    updatedAt?: Date;
}
export interface ISignUp {
    name: string;
    email: string;
    password: string;
    age: number;
}
export type ISignIn = Pick<IUser, "email" | "password">;
export type IResetPasswordSend = Pick<IUser, "email">;
export type IResetPasswordSet = Pick<IUser, "password"> & {
    token: string;
};
export type IChangePassword = Pick<IUser, "password"> & {
    oldPassword: string;
};
//# sourceMappingURL=user.interface.d.ts.map