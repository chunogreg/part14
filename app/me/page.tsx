import { generateToken } from "../actions/me";
import { getCurrentUser } from "../services/session";

export const instant = false;

export default async function MePage() {
  const user = await getCurrentUser();

  return (
    <div className="mt-10 flex flex-col justify-center items-center   ">
      <div className="flex flex-col gap-4 p-7 shadow ring-1 ring-gray-100">
        <h2 className="text-2xl font-bold">My Profile</h2>
        <p>
          {" "}
          <span className="font-bold">Name: </span> {user?.name}
        </p>
        <p>
          <span className="font-bold">Username: </span>
          {user?.username}{" "}
        </p>
        <p>____________________________________________________</p>
        <h3 className="text-lg font-bold">API Token</h3>
        <p className="flex flex-col gap-2  ml-4  ">
          <span>current token:</span>
          <span> {user?.token ? user.token : "no token generated yet"} </span>
        </p>
        <form action={generateToken}>
          <button
            type="submit"
            className="bg-cyan-700 text-white rounded px-3 py-1"
          >
            Generate New Token
          </button>
        </form>{" "}
      </div>
    </div>
  );
}
