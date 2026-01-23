import { Document, Model, Types } from "mongoose";
export interface BudgetDocument extends Document {
    userId: Types.ObjectId;
    year: number;
    month: number;
    amount: number;
}
export declare const BudgetModel: Model<BudgetDocument>;
//# sourceMappingURL=budget.model.d.ts.map