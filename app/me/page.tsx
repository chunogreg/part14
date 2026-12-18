import { redirect } from "next/navigation";
import { generateToken } from "../actions/me";
import { getReadingList, markAsRead } from "../services/readingList";
import { getCurrentUser } from "../services/session";
import { Suspense } from "react";
import { connection } from "next/server";

export const instant = false;

async function MeContent() {
  await connection();
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login");
  }

  const blogs = await getReadingList(Number(user?.id));

  const read = blogs.filter((blog) => blog.read);
  const unread = blogs.filter((blog) => !blog.read);

  return (
    <div className="mt-10 flex flex-col justify-center items-center   ">
      <div className="flex flex-col gap-4 p-7 shadow ring-1 ring-gray-100">
        <h2 className="text-2xl font-bold" data-testid="user-profile">
          My Profile
        </h2>
        <p data-testid="user-name" className="font-bold">
          {" "}
          Name: {user?.name}
        </p>
        <p data-testid="user-username" className="font-bold">
          {user?.username}{" "}
        </p>
        <p>__________________________________________________________</p>
        <div data-testid="reading-list-section">
          <div
            data-testid="empty-reading-list"
            className="text-lg font-bold mb-2"
          >
            Reading List
          </div>{" "}
          <p className="font-bold mb-2">unread ({unread.length})</p>
          <div data-testid="unread-section">
            {unread.length === 0 ? (
              <p data-testid="no-unread-blogs">no unread blogs</p>
            ) : (
              unread.map((item) => (
                <div
                  className="bg-amber-50 p-3 flex justify-between mb-3 gap-4"
                  key={item.id}
                >
                  {" "}
                  <span>{item.blog.title}</span>{" "}
                  <form action={markAsRead}>
                    <input type="hidden" name="id" value={item.blog.id} />
                    <button
                      type="submit"
                      data-testid="mark-read-"
                      className="bg-lime-600 px-2.5 py-1 text-white rounded"
                    >
                      mark as read
                    </button>
                  </form>
                </div>
              ))
            )}
          </div>
          <p className="font-bold mb-2 mt-5">read ({read.length})</p>
          {read.map((item) => (
            <div
              className="bg-cyan-50 p-3 flex justify-between mb-3 gap-4"
              key={item.id}
            >
              <span>{item.blog.title}</span>{" "}
            </div>
          ))}
        </div>
        <p>__________________________________________________________</p>

        <div data-testid="api-token-section">
          {" "}
          <h3 className="text-lg font-bold">API Token</h3>
          <div className="flex flex-col gap-2  ml-4  ">
            <span>current token:</span>
            <div data-testid="token-display">
              {" "}
              {user?.token ? (
                <span data-testid="api-token">{user.token}</span>
              ) : (
                <span data-testid="no-token-message">
                  no token generated yet{" "}
                </span>
              )}{" "}
            </div>
          </div>
          <form action={generateToken}>
            <button
              data-testid="generate-token-button"
              type="submit"
              className="bg-cyan-700 text-white rounded px-3 py-1"
            >
              Generate New Token
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default function MePage() {
  return (
    <Suspense fallback={<p>Loading Profile . . . </p>}>
      <MeContent />
    </Suspense>
  );
}
