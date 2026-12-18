"use server";

import { signIn } from "@/auth";
import { AuthError } from "next-auth";
//import { signIn } from "next-auth/react";

export async function loginAction(formData: FormData) {
  //   const result =
  try {
    await signIn("credentials", {
      username: formData.get("username"),
      password: formData.get("password"),
      redirect: false,
    });
    return { success: true };
  } catch (error) {
    if (error instanceof AuthError) {
      return { success: false, error: "invalid username or password" };
    }
    throw error;
  }
}
