"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

import { addBlogs, like } from "../services/blogs";
import { auth } from "@/auth";

// export type BlogState = {
//   errors?: {
//     title?: string;
//     author?: string;
//     url?: string;
//   };
//   values?: {
//     title?: string;
//     author?: string;
//     url?: string;
//   };
// };

//export const instant = true;
export const createBlog = async (
  prevState: {
    error: string;
    success?: boolean;
    values?: { title?: string; author?: string; url?: string };
  },
  formData: FormData,
) => {
  const session = await auth();
  if (!session) {
    redirect("/login");
  }

  const title = formData.get("title") as string;

  const author = formData.get("author") as string;

  const url = formData.get("url") as string;

  const likes = Number(formData.get("likes"));
  const values = { title, author, url };

  // const errors = {
  //   title: "",
  //   author: "",
  //   url: "",
  // };

  if (!title || title.length < 5) {
    return {
      error: "Title must be atleast 5 characters",
      success: false,
      values,
    };
    //errors.title = "Title must be atleast 5 characters";
  }
  if (!author || author.length < 5) {
    return {
      error: "Author must be atleast 5 characters",
      success: false,
      values,
    };
    //errors.author = "Author field must be atleast 5 characters";
  }
  if (!url || url.length < 5) {
    return {
      error: "Url must be atleast 5 characters",
      success: false,
      values,
    };
    //errors.url = "Url field must be atleast 5 characters";
  }

  // if (Object.keys(errors).length > 0) {
  //   return { errors, values: { title, author, url } };
  // }

  await addBlogs(title, author, url, likes);
  revalidatePath("/blogs");
  // redirect("/blogs");
  return { error: "", success: true };
};

export const likeABlog = async (formData: FormData) => {
  const id = Number(formData.get("id"));
  await like(id);
  revalidatePath("/blogs");
  revalidatePath(`/blogs/${id}`);
};
