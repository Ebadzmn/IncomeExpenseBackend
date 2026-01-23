import { Document, Model, Types } from "mongoose";
export interface TransactionDocument extends Document {
    userId: Types.ObjectId;
    name: string;
    categoryId: Types.ObjectId;
    type: "income" | "expense";
    price: number;
    date: Date;
}
export declare const TransactionModel: Model<TransactionDocument>;
//# sourceMappingURL=transaction.model.d.ts.map