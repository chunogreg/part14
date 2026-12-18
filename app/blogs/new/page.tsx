"use client";

// import { BlogState, createBlog } from "@/app/actions/blogs";
import { createBlog } from "@/app/actions/blogs";
import BlogInput from "@/app/components/BlogInput";
import { useNotification } from "@/app/components/NotificationContext";
import { useRouter } from "next/navigation";
//import { useRouter } from "next/router";

import { useActionState, useEffect } from "react";

const NewBlog = () => {
  // const initialState: BlogState = {
  //   errors: {},
  //   values: { title: "", author: "", url: "" },
  // };

  // const [state, formAction] = useActionState(createBlog, initialState);

  const [state, formAction] = useActionState(createBlog, {
    error: "",
    success: false,
  });
  const { showNotification } = useNotification();
  const router = useRouter();

  useEffect(() => {
    if (state?.success) {
      router.push("/blogs");
      showNotification("Blog created");
    }
  }, [router, showNotification, state]);

  return (
    <div className="flex flex-col items-center justify-center gap-4 mt-8 ">
      <h2 className="text-2xl font-bold text-center">Create a new blog</h2>
      <form action={formAction} className="w-full max-w-md">
        {state.error && (
          <p data-testid="error-message" style={{ color: "red" }}>
            {state.error}
          </p>
        )}
        <BlogInput type="text" name="title" required label="Title" />
        <BlogInput type="text" name="author" required label="Author" />
        <BlogInput type="text" name="url" required label="URL" />
        <div className="mt-3 flex items-center justify-center ">
          {" "}
          <button
            type="submit"
            className="font-bold border rounded bg-gray-700 text-white px-4 py-1"
            data-testid="create-blog-button"
          >
            create
          </button>
        </div>
      </form>
    </div>
  );
};

export default NewBlog;
