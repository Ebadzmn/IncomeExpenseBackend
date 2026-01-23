import { Response, NextFunction } from "express";
import { AuthRequest } from "../../middleware/auth.middleware";
export declare function createTransactionHandler(req: AuthRequest, res: Response, next: NextFunction): Promise<Response<any, Record<string, any>> | undefined>;
export declare function getTransactionsHandler(req: AuthRequest, res: Response, next: NextFunction): Promise<Response<any, Record<string, any>> | undefined>;
//# sourceMappingURL=transaction.controller.d.ts.map