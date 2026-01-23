import { Category } from "../../types/category";
export declare function createCategory(input: {
    userId: string;
    name: string;
}): Promise<Category>;
export declare function getCategories(userId: string): Promise<Category[]>;
//# sourceMappingURL=category.service.d.ts.map