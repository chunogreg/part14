import React from "react";
import { getBlogs } from "../services/blogs";
import Link from "next/link";

export const instant = false;

const Blogs = async ({
  searchParams,
}: {
  searchParams: Promise<{ filter?: string }>;
}) => {
  const { filter = "" } = await searchParams;

  const blogs = await getBlogs();
  const sortedBlogs = blogs
    .filter((blog) => blog.title.toLowerCase().includes(filter.toLowerCase()))
    .sort((a, b) => (b.likes ?? 0) - (a.likes ?? 0));
  return (
    <div>
      {" "}
      <h2>Blogs</h2>
      <div>
        {" "}
        <form method="get">
          <input type="text" name="filter" placeholder="Search by title" />

          <button type="submit">Search</button>
        </form>
      </div>
      <ul>
        {sortedBlogs.map((blog) => (
          <li key={blog.id}>
            <Link href={`/blogs/${blog.id}`}>{blog.title}</Link> {blog.author}{" "}
            {blog.url} {blog.likes}{" "}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Blogs;
