import { Router } from "express";
import {
  signupHandler,
  loginHandler,
} from "../app/auth/auth.controller";

const router = Router();

router.post("/auth/signup", signupHandler);
router.post("/auth/login", loginHandler);

export default router;

