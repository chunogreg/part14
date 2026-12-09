import { likeABlog } from "@/app/actions/blogs";
import { getBlogById } from "@/app/services/blogs";
import { notFound } from "next/navigation";

export const instant = false;

const BlogPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const blog = await getBlogById(Number(id));
  if (!blog) {
    notFound();
  }
  return (
    <div>
      {" "}
      <h2>{blog.title}</h2>
      <p>
        {" "}
        {blog.author} {blog.url} {blog.likes}
      </p>
      <form action={likeABlog}>
        {" "}
        <input type="hidden" name="id" value={blog.id} />{" "}
        <button type="submit">Like</button>{" "}
      </form>
    </div>
  );
};

export default BlogPage;
