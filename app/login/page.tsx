"use client";

import { signIn } from "next-auth/react";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useNotification } from "../components/NotificationContext";
import { loginAction } from "../actions/auth";

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const { showNotification } = useNotification();

  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    // const result = await signIn("credentials", {
    //   username: formData.get("username"),
    //   password: formData.get("password"),
    //   redirect: false,
    // });

    const result = await loginAction(formData);

    if (result?.error) {
      setError("Invalid username or password");
    } else {
      showNotification("login successful");

      router.push("/");
      router.refresh();
    }
  };

  return (
    <div className="flex flex-col items-center mt-18 gap-2">
      <h2 className=" text-4xl">Login</h2>
      {error && (
        <p style={{ color: "red" }} data-testid="error-message">
          {error}
        </p>
      )}
      <form
        onSubmit={handleSubmit}
        className="flex flex-col items-center mt-8 gap-1 "
      >
        <div className="flex items-center gap-4">
          <label className="flex items-center mb-4" htmlFor="username">
            Username
          </label>
          <input
            id="username"
            type="text"
            name="username"
            required
            className=" border rounded font-bold px-4 py-1 w-full mb-4 "
          />
        </div>
        <div className="flex items-center gap-4">
          <label htmlFor="password" className="flex items-center mb-4">
            Password{" "}
          </label>
          <input
            id="password"
            type="password"
            name="password"
            required
            className=" border rounded font-bold px-4 py-1 w-full mb-4 "
          />
        </div>

        <div>
          <button
            type="submit"
            data-testid="login-button"
            className="bg-cyan-700 text-white rounded px-3 py-1"
          >
            Login
          </button>
        </div>
      </form>
    </div>
  );
}

// export default function LoginPage() {
//   return (
//     <Suspense fallback={<p>Loadong HomePage . . .</p>}>
//       <LoginForm />
//     </Suspense>
//   );
// }
