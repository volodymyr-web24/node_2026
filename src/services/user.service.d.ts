declare class UserService {
    getAll(): Promise<(import("mongoose").Document<unknown, {}, {
        name: string;
        age: number;
        email: string;
        password: string;
        isVerified: boolean;
        isDeleted: boolean;
        phone?: string;
        avatar?: string;
        role?: any;
    } & import("mongoose").DefaultTimestampProps, {}, {
        timestamps: true;
        versionKey: false;
    }> & {
        name: string;
        age: number;
        email: string;
        password: string;
        isVerified: boolean;
        isDeleted: boolean;
        phone?: string;
        avatar?: string;
        role?: any;
    } & import("mongoose").DefaultTimestampProps & {
        _id: import("mongoose").Types.ObjectId;
    })[]>;
    getById(userId: string): Promise<import("mongoose").Document<unknown, {}, {
        name: string;
        age: number;
        email: string;
        password: string;
        isVerified: boolean;
        isDeleted: boolean;
        phone?: string;
        avatar?: string;
        role?: any;
    } & import("mongoose").DefaultTimestampProps, {}, {
        timestamps: true;
        versionKey: false;
    }> & {
        name: string;
        age: number;
        email: string;
        password: string;
        isVerified: boolean;
        isDeleted: boolean;
        phone?: string;
        avatar?: string;
        role?: any;
    } & import("mongoose").DefaultTimestampProps & {
        _id: import("mongoose").Types.ObjectId;
    }>;
    getByEmail(email: string): Promise<import("mongoose").Document<unknown, {}, {
        name: string;
        age: number;
        email: string;
        password: string;
        isVerified: boolean;
        isDeleted: boolean;
        phone?: string;
        avatar?: string;
        role?: any;
    } & import("mongoose").DefaultTimestampProps, {}, {
        timestamps: true;
        versionKey: false;
    }> & {
        name: string;
        age: number;
        email: string;
        password: string;
        isVerified: boolean;
        isDeleted: boolean;
        phone?: string;
        avatar?: string;
        role?: any;
    } & import("mongoose").DefaultTimestampProps & {
        _id: import("mongoose").Types.ObjectId;
    }>;
    create(dto: any): Promise<import("mongoose").Document<unknown, {}, {
        name: string;
        age: number;
        email: string;
        password: string;
        isVerified: boolean;
        isDeleted: boolean;
        phone?: string;
        avatar?: string;
        role?: any;
    } & import("mongoose").DefaultTimestampProps, {}, {
        timestamps: true;
        versionKey: false;
    }> & {
        name: string;
        age: number;
        email: string;
        password: string;
        isVerified: boolean;
        isDeleted: boolean;
        phone?: string;
        avatar?: string;
        role?: any;
    } & import("mongoose").DefaultTimestampProps & {
        _id: import("mongoose").Types.ObjectId;
    }>;
    updateById(userId: any, dto: any): Promise<import("mongoose").Document<unknown, {}, {
        name: string;
        age: number;
        email: string;
        password: string;
        isVerified: boolean;
        isDeleted: boolean;
        phone?: string;
        avatar?: string;
        role?: any;
    } & import("mongoose").DefaultTimestampProps, {}, {
        timestamps: true;
        versionKey: false;
    }> & {
        name: string;
        age: number;
        email: string;
        password: string;
        isVerified: boolean;
        isDeleted: boolean;
        phone?: string;
        avatar?: string;
        role?: any;
    } & import("mongoose").DefaultTimestampProps & {
        _id: import("mongoose").Types.ObjectId;
    }>;
    deleteById(userId: any): Promise<import("mongoose").Document<unknown, {}, {
        name: string;
        age: number;
        email: string;
        password: string;
        isVerified: boolean;
        isDeleted: boolean;
        phone?: string;
        avatar?: string;
        role?: any;
    } & import("mongoose").DefaultTimestampProps, {}, {
        timestamps: true;
        versionKey: false;
    }> & {
        name: string;
        age: number;
        email: string;
        password: string;
        isVerified: boolean;
        isDeleted: boolean;
        phone?: string;
        avatar?: string;
        role?: any;
    } & import("mongoose").DefaultTimestampProps & {
        _id: import("mongoose").Types.ObjectId;
    }>;
}
export declare const userService: UserService;
export {};
//# sourceMappingURL=user.service.d.ts.map