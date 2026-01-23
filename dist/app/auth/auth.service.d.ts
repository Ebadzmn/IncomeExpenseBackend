import { User } from "../../types/user";
export declare function signup(input: {
    name: string;
    email: string;
    password: string;
}): Promise<{
    user: User;
    token: string;
}>;
export declare function login(input: {
    email: string;
    password: string;
}): Promise<{
    user: User;
    token: string;
}>;
//# sourceMappingURL=auth.service.d.ts.map