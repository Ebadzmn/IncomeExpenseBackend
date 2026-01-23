import { Response, NextFunction } from "express";
import { AuthRequest } from "../../middleware/auth.middleware";
export declare function createBudgetHandler(req: AuthRequest, res: Response, next: NextFunction): Promise<Response<any, Record<string, any>> | undefined>;
export declare function getBudgetSummaryHandler(req: AuthRequest, res: Response, next: NextFunction): Promise<Response<any, Record<string, any>> | undefined>;
//# sourceMappingURL=budget.controller.d.ts.map