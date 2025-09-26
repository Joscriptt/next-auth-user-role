import * as z from "zod";

export const userAuthSchema = z.object({
  email: z
    .string()
    .min(1, "Dear user, please enter an Email")
    .email("Please enter a valid email address"),
});
