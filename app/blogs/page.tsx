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
    <div className="flex flex-col items-center mt-8 gap-4">
      {" "}
      <h2 className=" text-4xl mb-4 ">Blogs</h2>
      <div>
        {" "}
        <form method="get">
          <div className="flex items-center gap-4">
            <input
              data-testid="filter-input"
              type="text"
              name="filter"
              placeholder="Search by title"
              className="rounded-lg border px-4 py-1"
            />
            <button
              data-testid="search-button"
              type="submit"
              className="bg-gray-600 py-1 px-4 rounded-lg text-white "
            >
              Search
            </button>
          </div>
        </form>
      </div>
      <ul
        className="text-blue-900 font-extralight list-disc"
        data-testid="blogs-list"
      >
        {sortedBlogs.map((blog) => (
          <li key={blog.id} className="p-1">
            <Link href={`/blogs/${blog.id}`}> {blog.title}</Link>
            {blog.likes} likes
            {/* by {blog.author}{" "} */}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Blogs;
