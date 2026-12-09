"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { loginAdmin } from "@/app/actions";
import { IDLE } from "@/lib/form-state";

export default function LoginForm() {
  const router = useRouter();
  const [state, action, pending] = useActionState(loginAdmin, IDLE);

  useEffect(() => {
    if (state.status === "ok") router.refresh();
  }, [state.status, router]);

  return (
    <form action={action} className="enquiry">
      <h1 className="admin-h">Enquiries</h1>
      <label>
        <span>Password</span>
        <input name="password" type="password" required autoComplete="current-password" />
      </label>
      {state.status === "error" && state.message ? (
        <p className="enquiry-error" role="alert">{state.message}</p>
      ) : null}
      <button className="btn" type="submit" disabled={pending}>
        {pending ? "Checking…" : "Sign in"}
      </button>
    </form>
  );
}
