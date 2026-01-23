import { Document, Model, Types } from "mongoose";
export interface CategoryDocument extends Document {
    userId: Types.ObjectId;
    name: string;
}
export declare const CategoryModel: Model<CategoryDocument>;
//# sourceMappingURL=category.model.d.ts.map