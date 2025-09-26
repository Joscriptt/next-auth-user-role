import type { NextAuthConfig } from "next-auth";
import Github from "next-auth/providers/github";
// import Resend from "next-auth/providers/resend";

import { env } from "@/env.mjs";

export default {
  providers: [
    // Github({
    //   clientId: process.env.AUTH_GITHUB_ID,
    //   clientSecret: process.env.AUTH_GITHUB_SECRET,
    // }),
    Github({
      clientId: env.AUTH_GITHUB_ID,
      clientSecret: env.AUTH_GITHUB_SECRET,
    }),

    // Resend({
    //   apiKey: process.env.RESEND_API_KEY,
    //   from: "Next Template App <onboarding@resend.dev>",
    // }),
  ],
} satisfies NextAuthConfig;
