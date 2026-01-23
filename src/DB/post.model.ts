import mongoose, { Schema, Document, Model } from "mongoose";

export interface PostDocument extends Document {
  id: string;
  name: string;
  title: string;
  description: string;
}

const PostSchema: Schema<PostDocument> = new Schema<PostDocument>({
  id: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
});

export const PostModel: Model<PostDocument> =
  mongoose.models.Post || mongoose.model<PostDocument>("Post", PostSchema);
