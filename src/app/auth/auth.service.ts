import bcrypt from "bcrypt";
import jwt, { SignOptions } from "jsonwebtoken";
import dotenv from "dotenv";
import { UserModel } from "../../DB/user.model";
import { User } from "../../types/user";

dotenv.config();

const JWT_SECRET = process.env.JWT_SECRET || "";
const JWT_EXPIRES_IN: Exclude<SignOptions["expiresIn"], undefined> =
  (process.env.JWT_EXPIRES_IN as Exclude<
    SignOptions["expiresIn"],
    undefined
  >) || "7d";

function mapUser(doc: {
  id?: string;
  _id?: unknown;
  name: string;
  email: string;
}): User {
  return {
    id: doc.id ?? String(doc._id),
    name: doc.name,
    email: doc.email,
  };
}

export async function signup(input: {
  name: string;
  email: string;
  password: string;
}): Promise<{ user: User; token: string }> {
  if (!JWT_SECRET) {
    throw new Error("JWT_SECRET_MISSING");
  }

  const normalizedEmail = input.email.toLowerCase().trim();

  const existing = await UserModel.findOne({ email: normalizedEmail });
  if (existing) {
    throw new Error("EMAIL_TAKEN");
  }

  const hashedPassword = await bcrypt.hash(input.password, 10);

  const doc = await UserModel.create({
    name: input.name,
    email: normalizedEmail,
    password: hashedPassword,
  });

  const user = mapUser(doc);

  const payload = { sub: user.id, email: user.email };
  const options: SignOptions = { expiresIn: JWT_EXPIRES_IN };
  const token = jwt.sign(payload, JWT_SECRET, options);

  return { user, token };
}

export async function login(input: {
  email: string;
  password: string;
}): Promise<{ user: User; token: string }> {
  if (!JWT_SECRET) {
    throw new Error("JWT_SECRET_MISSING");
  }

  const normalizedEmail = input.email.toLowerCase().trim();

  const doc = await UserModel.findOne({ email: normalizedEmail });
  if (!doc) {
    throw new Error("INVALID_CREDENTIALS");
  }

  const passwordMatches = await bcrypt.compare(input.password, doc.password);
  if (!passwordMatches) {
    throw new Error("INVALID_CREDENTIALS");
  }

  const user = mapUser(doc);

  const payload = { sub: user.id, email: user.email };
  const options: SignOptions = { expiresIn: JWT_EXPIRES_IN };
  const token = jwt.sign(payload, JWT_SECRET, options);

  return { user, token };
}
