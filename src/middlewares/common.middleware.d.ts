declare class CommonMiddleware {
    isIdValid(key: any): (req: any, res: any, next: any) => void;
    isBodyValid(validator: any): (req: any, res: any, next: any) => Promise<void>;
}
export declare const commonMiddleware: CommonMiddleware;
export {};
//# sourceMappingURL=common.middleware.d.ts.map