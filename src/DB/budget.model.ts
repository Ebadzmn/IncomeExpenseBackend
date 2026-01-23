import mongoose, { Schema, Document, Model, Types } from "mongoose";

export interface BudgetDocument extends Document {
  userId: Types.ObjectId;
  year: number;
  month: number;
  amount: number;
}

const BudgetSchema: Schema<BudgetDocument> = new Schema<BudgetDocument>({
  userId: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  year: {
    type: Number,
    required: true,
  },
  month: {
    type: Number,
    required: true,
    min: 1,
    max: 12,
  },
  amount: {
    type: Number,
    required: true,
  },
});

export const BudgetModel: Model<BudgetDocument> =
  mongoose.models.Budget ||
  mongoose.model<BudgetDocument>("Budget", BudgetSchema);

