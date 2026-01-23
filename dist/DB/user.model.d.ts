import { Document, Model } from "mongoose";
export interface UserDocument extends Document {
    name: string;
    email: string;
    password: string;
}
export declare const UserModel: Model<UserDocument>;
//# sourceMappingURL=user.model.d.ts.map