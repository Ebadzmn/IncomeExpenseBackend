import { Request, Response, NextFunction } from "express";
export interface AuthUser {
    id: string;
    email: string;
}
export interface AuthRequest extends Request {
    user?: AuthUser;
}
export declare function requireAuth(req: AuthRequest, res: Response, next: NextFunction): void;
//# sourceMappingURL=auth.middleware.d.ts.map