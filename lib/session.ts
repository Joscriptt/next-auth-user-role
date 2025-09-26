import "server-only";

// get current user from Auth not from database

import { auth } from "@/auth";
import { cache } from "react";

export const getCurrentUser = cache(async () => {
  const session = await auth();
  if (!session?.user) {
    return undefined;
  }
  return session.user;
});
