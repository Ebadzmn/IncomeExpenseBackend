import mongoose, { Schema, Document, Model, Types } from "mongoose";

export interface TransactionDocument extends Document {
  userId: Types.ObjectId;
  name: string;
  categoryId: Types.ObjectId;
  type: "income" | "expense";
  price: number;
  date: Date;
}

const TransactionSchema: Schema<TransactionDocument> =
  new Schema<TransactionDocument>({
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
    categoryId: {
      type: Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },
    type: {
      type: String,
      enum: ["income", "expense"],
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
  });

export const TransactionModel: Model<TransactionDocument> =
  mongoose.models.Transaction ||
  mongoose.model<TransactionDocument>("Transaction", TransactionSchema);
