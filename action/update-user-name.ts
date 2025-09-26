"use server";
import { auth } from "@/auth";
import { prisma } from "@/lib/db";
import { userNameSchema } from "@/lib/validations/user";
import { revalidatePath } from "next/cache";

export type FormData = {
  name: string;
};

export const updateUserName = async (userId: string, data: FormData) => {
  try {
    const session = await auth();
    if (!session?.user || session?.user.id !== userId) {
      throw new Error("Unauthorized");
    }
    const { name } = userNameSchema.parse(data);
    // update user name
    await prisma.user.update({
      where: {
        id: userId,
      },
      data: {
        name: name,
      },
    });
    revalidatePath("/dashboard/settings");
    return { status: "success" };
  } catch (error) {
    return { status: "error" };
  }
};
