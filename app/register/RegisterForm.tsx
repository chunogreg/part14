"use client";

import { registerUser, UserState } from "../actions/users";
import { useActionState } from "react";

export default function RegisterForm() {
  const initialState: UserState = {
    errors: {},
    values: { username: "", password: "", confirmPassword: "" },
  };
  const [state, formAction] = useActionState(registerUser, initialState);
  return (
    <div className="flex flex-col items-center mt-8 gap-4">
      <h2 className=" text-4xl mb-4 ">Register</h2>
      <form
        action={formAction}
        className="w-full max-w-md flex flex-col justify-center "
      >
        <div className="flex items-center gap-4">
          <label htmlFor="username" className="flex items-center mb-4">
            Username
          </label>
          <input
            id="username"
            type="text"
            name="username"
            required
            defaultValue={state.values?.username}
            className=" border rounded px-4 py-1 w-full mb-4 "
          />

          {state.errors?.username && (
            <p style={{ color: "red" }} data-testid="username-error">
              {" "}
              {state.errors.username}{" "}
            </p>
          )}
        </div>
        <div className="flex items-center gap-4">
          <label htmlFor="name" className="flex items-center gap-3 mb-4">
            Name
          </label>
          <input
            id="name"
            type="text"
            name="name"
            required
            defaultValue={state.values?.name}
            className=" border rounded px-4 py-1 w-full mb-4 "
          />
        </div>
        <div className="flex items-center gap-4">
          <label htmlFor="password" className="flex items-center gap-3 mb-4">
            Password
          </label>
          <input
            id="password"
            type="password"
            name="password"
            required
            defaultValue={state.values?.password}
            className=" border rounded px-4 py-1 w-full mb-4 "
          />

          {state.errors?.password && (
            <p style={{ color: "red" }}> {state.errors.password} </p>
          )}
        </div>

        <div className="flex items-center gap-4">
          <label
            htmlFor="confirmPassword"
            className="flex items-center gap-3 mb-4"
          >
            Confirm Password
          </label>
          <input
            id="confirmPassword"
            type="password"
            name="confirmPassword"
            required
            defaultValue={state.values?.confirmPassword}
            className=" border rounded font-bold px-4 py-1 w-full mb-4 "
          />

          {state.errors?.confirmPassword && (
            <p style={{ color: "red" }} data-testid="passwordConfirm-error">
              {state.errors.confirmPassword}
            </p>
          )}
        </div>

        <div className="flex items-center gap-4">
          <button
            data-testid="register-button"
            type="submit"
            className="bg-cyan-700 text-white rounded px-3 py-1"
          >
            Register
          </button>
        </div>
      </form>
    </div>
  );
}
