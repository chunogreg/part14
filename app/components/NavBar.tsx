"use client";
import { signOut, useSession } from "next-auth/react";
import NavLink from "./NavLink";

export default function NavBar() {
  const { data: session } = useSession();

  return (
    <nav className="py-2 px-5.5 flex items-center justify-between gap-5 bg-gray-700 text-gray-100">
      <div>
        <NavLink href="/"> Home </NavLink>{" "}
      </div>
      <div className="flex items-center gap-4">
        {" "}
        <NavLink href="/blogs"> Blogs </NavLink>
        <NavLink href="/users"> Users </NavLink>
        <div className="ml-auto flex items-center gap-6 ">
          {session ? (
            <>
              <NavLink href="/blogs/new"> create new </NavLink>
              {/* <em> {session.user?.name} logged In </em> */}
              <NavLink href="/me"> me </NavLink>
              <button
                onClick={() => signOut()}
                className="  hover:bg-gray-500 bg-amber-700  round-lg px-3 py-1 "
              >
                {" "}
                Logout{" "}
              </button>
            </>
          ) : (
            <>
              <NavLink href="/login"> Login </NavLink>
              <NavLink href="/register"> Register </NavLink>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
