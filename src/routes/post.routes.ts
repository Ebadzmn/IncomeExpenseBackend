import { Router } from "express";
import {
  createPostHandler,
  getPostsHandler,
} from "../app/post/post.controller";

const router = Router();

router.post("/posts", createPostHandler);
router.get("/posts", getPostsHandler);

export default router;
