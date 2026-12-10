import { getUserWithBlogs } from "@/app/services/users";
import Link from "next/link";

import { notFound } from "next/navigation";

export const instant = false;

const UserPage = async ({
  params,
}: {
  params: Promise<{ username: string }>;
}) => {
  const { username } = await params;
  const user = await getUserWithBlogs(username);
  if (!user) {
    notFound();
  }

  return (
    <div>
      <h2>{user.name}</h2> <p>Username: {user.username}</p> <h3> Blogs </h3>
      <div>
        {user.blogs.map((blog) => (
          <li key={blog.id}>
            <Link href={`/blogs/${blog.id}`}> {blog.title} </Link>{" "}
            <p> likes: {blog.likes} likes </p>
          </li>
        ))}{" "}
      </div>
    </div>
  );
};

export default UserPage;
