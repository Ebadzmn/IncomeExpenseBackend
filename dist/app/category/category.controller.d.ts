import { Response, NextFunction } from "express";
import { AuthRequest } from "../../middleware/auth.middleware";
export declare function createCategoryHandler(req: AuthRequest, res: Response, next: NextFunction): Promise<Response<any, Record<string, any>> | undefined>;
export declare function getCategoriesHandler(req: AuthRequest, res: Response, next: NextFunction): Promise<Response<any, Record<string, any>> | undefined>;
//# sourceMappingURL=category.controller.d.ts.map