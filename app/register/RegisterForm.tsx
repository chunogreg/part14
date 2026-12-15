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
    <div>
      <h2>Register</h2>
      <form action={formAction}>
        <div>
          <label>
            Username
            <input
              type="text"
              name="username"
              required
              defaultValue={state.values?.username}
            />
          </label>
          {state.errors?.username && (
            <p style={{ color: "red" }}> {state.errors.username} </p>
          )}
        </div>
        <div>
          <label>
            Name
            <input
              type="text"
              name="name"
              required
              defaultValue={state.values?.name}
            />
          </label>
        </div>
        <div>
          <label>
            Password
            <input
              type="password"
              name="password"
              required
              defaultValue={state.values?.password}
            />
          </label>
          {state.errors?.password && (
            <p style={{ color: "red" }}> {state.errors.password} </p>
          )}
        </div>

        <div>
          <label>
            Confirm Password
            <input
              type="password"
              name="confirmPassword"
              required
              defaultValue={state.values?.confirmPassword}
            />
          </label>
          {state.errors?.confirmPassword && (
            <p style={{ color: "red" }}> {state.errors.confirmPassword} </p>
          )}
        </div>

        <div>
          <button type="submit">Register</button>
        </div>
      </form>
    </div>
  );
}
