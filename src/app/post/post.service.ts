import { Post } from "../../types/post";
import { PostModel } from "../../DB/post.model";

export function createPost(input: {
  id: string | number;
  name: string;
  title: string;
  description: string;
}): Promise<Post> {
  return PostModel.create({
    id: String(input.id),
    name: input.name,
    title: input.title,
    description: input.description,
  }).then((doc) => ({
    id: doc.id,
    name: doc.name,
    title: doc.title,
    description: doc.description,
  }));
}

export function getPosts(): Promise<Post[]> {
  return PostModel.find().then((docs) =>
    docs.map((doc) => ({
      id: doc.id,
      name: doc.name,
      title: doc.title,
      description: doc.description,
    }))
  );
}
