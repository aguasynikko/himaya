"use client";

import { useActionState } from "react";
import { signIn, type SignInState } from "../actions";

const input =
  "block min-h-[48px] w-full rounded-[10px] border border-hairline bg-[#fbf6ec] px-3.5 text-[16px] focus:border-terracotta focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta";

export function SignInForm() {
  const [state, action, pending] = useActionState<SignInState, FormData>(signIn, {});
  return (
    <form action={action} className="flex flex-col gap-4">
      {state.error ? (
        <p role="alert" className="rounded-[10px] border border-terracotta/50 bg-[#f7e9de] px-4 py-3 text-[15px]">
          {state.error}
        </p>
      ) : null}
      <div>
        <label htmlFor="email" className="mb-1.5 block text-[15px] font-medium">
          Email
        </label>
        <input id="email" name="email" type="email" autoComplete="username" required className={input} />
      </div>
      <div>
        <label htmlFor="password" className="mb-1.5 block text-[15px] font-medium">
          Password
        </label>
        <input id="password" name="password" type="password" autoComplete="current-password" required className={input} />
      </div>
      <button type="submit" disabled={pending} className="btn btn-navy mt-2 w-full disabled:opacity-80">
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
