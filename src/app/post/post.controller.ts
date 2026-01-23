import { Request, Response, NextFunction } from "express";
import { createPost, getPosts } from "./post.service";
import { AppError } from "../../errors/AppError";

export async function createPostHandler(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const { id, name, title, description } = req.body as {
      id?: string | number;
      name?: string;
      title?: string;
      description?: string;
    };

    if (id === undefined || !name || !title || !description) {
      throw new AppError(
        400,
        `id: ${id}, name: ${name}, title: ${title}, description: ${description} are required` 
      );
    }

    const post = await createPost({
      id,
      name,
      title,
      description,
    });

    return res.status(201).json({
      success: true,
      data: post,
    });
  } catch (error) {
    next(error);
  }
}

export async function getPostsHandler(
  _req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const posts = await getPosts();

    return res.status(200).json({
      success: true,
      data: posts,
    });
  } catch (error) {
    next(error);
  }
}
