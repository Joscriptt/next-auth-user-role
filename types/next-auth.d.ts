import { UserRole } from "@prisma/client";
import { DefaultSession, User } from "next-auth";

import { JWT } from "next-auth/jwt";

export type ExtendUser = User & {
  role: UserRole;
};

declare module "next-auth/jwt" {
  interface JWT {
    role: UserRole;
  }
}

declare module "next-auth" {
  interface Session {
    user: ExtendUser;
  }
}

declare module "next-auth" {
  interface Session {
    user: {
      role: UserRole;
    } & DefaultSession["user"];
  }
}
