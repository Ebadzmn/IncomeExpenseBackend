import mongoose, { Schema, Document, Model, Types } from "mongoose";

export interface CategoryDocument extends Document {
  userId: Types.ObjectId;
  name: string;
}

const CategorySchema: Schema<CategoryDocument> =
  new Schema<CategoryDocument>({
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    name: {
      type: String,
      required: true,
    },
  });

export const CategoryModel: Model<CategoryDocument> =
  mongoose.models.Category ||
  mongoose.model<CategoryDocument>("Category", CategorySchema);
