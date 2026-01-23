import { Document, Model } from "mongoose";
export interface PostDocument extends Document {
    id: string;
    name: string;
    title: string;
    description: string;
}
export declare const PostModel: Model<PostDocument>;
//# sourceMappingURL=post.model.d.ts.map