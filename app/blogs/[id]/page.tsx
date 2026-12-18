import { likeABlog } from "@/app/actions/blogs";
import { getBlogById } from "@/app/services/blogs";
import { addToReadingList } from "@/app/services/readingList";
import { notFound } from "next/navigation";

export const instant = false;

const BlogPage = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const blog = await getBlogById(Number(id));
  if (!blog) {
    notFound();
  }
  return (
    <div className="flex flex-col items-center">
      <div
        data-testid="blog-detail"
        className="flex flex-col items-start mt-18 gap-2 justify-center shadow-2xl w-2xl rounded p-6 "
      >
        {" "}
        <h2 data-testid="blog-title" className=" text-3xl mb-4 ">
          {blog.title}
        </h2>
        <p>
          by{" "}
          <span data-testid="blog-author" className="font-bold ml-2">
            {blog.author}
          </span>{" "}
        </p>
        <form action={likeABlog} className="flex items-center gap-4">
          <div className="flex items-center    gap-4">
            Likes: {blog.likes}
            <button
              type="submit"
              className=" px-4 py-1 bg-cyan-600 text-white rounded active:scale-110 hover:bg-cyan-700"
            >
              Like
            </button>{" "}
            <button
              data-testid="add-to-reading-list-button"
              type="submit"
              formAction={addToReadingList}
              className=" px-4 py-1 bg-[#3E9678] text-white rounded active:scale-110 hover:bg-cyan-500"
            >
              add to reading list
            </button>
          </div>
          <input type="hidden" name="id" value={blog.id} />{" "}
        </form>{" "}
        <a className="text-cyan-700" href={blog.url}>
          {blog.url}
        </a>
      </div>
    </div>
  );
};

export default BlogPage;
