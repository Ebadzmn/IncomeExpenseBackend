import { Post } from "../../types/post";
export declare function createPost(input: {
    id: string | number;
    name: string;
    title: string;
    description: string;
}): Promise<Post>;
export declare function getPosts(): Promise<Post[]>;
//# sourceMappingURL=post.service.d.ts.map