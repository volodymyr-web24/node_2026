import { Schema } from "mongoose";
export declare const User: import("mongoose").Model<{
    name: string;
    age: number;
    email: string;
    password: string;
    isVerified: boolean;
    isDeleted: boolean;
    phone?: string;
    avatar?: string;
    role?: any;
} & import("mongoose").DefaultTimestampProps, {}, {}, {}, import("mongoose").Document<unknown, {}, {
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
}, Schema<any, import("mongoose").Model<any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
    versionKey: false;
}, {
    name: string;
    age: number;
    email: string;
    password: string;
    isVerified: boolean;
    isDeleted: boolean;
    phone?: string;
    avatar?: string;
    role?: any;
} & import("mongoose").DefaultTimestampProps, import("mongoose").Document<unknown, {}, import("mongoose").FlatRecord<{
    name: string;
    age: number;
    email: string;
    password: string;
    isVerified: boolean;
    isDeleted: boolean;
    phone?: string;
    avatar?: string;
    role?: any;
} & import("mongoose").DefaultTimestampProps>, {}, import("mongoose").MergeType<import("mongoose").DefaultSchemaOptions, {
    timestamps: true;
    versionKey: false;
}>> & import("mongoose").FlatRecord<{
    name: string;
    age: number;
    email: string;
    password: string;
    isVerified: boolean;
    isDeleted: boolean;
    phone?: string;
    avatar?: string;
    role?: any;
} & import("mongoose").DefaultTimestampProps> & {
    _id: import("mongoose").Types.ObjectId;
}>>;
//# sourceMappingURL=user_model_schema.d.ts.map