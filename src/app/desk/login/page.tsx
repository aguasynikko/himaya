import type { Metadata } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";
import { createDeskClient } from "@/lib/supabase/server";
import { SignInForm } from "./SignInForm";

export const metadata: Metadata = { title: "Sign in" };

/** Staff who are already signed in skip straight to the desk. */
async function AlreadySignedIn() {
  const supabase = await createDeskClient();
  if (!supabase) return null;
  const { data } = await supabase.auth.getClaims();
  if (data?.claims?.sub) redirect("/desk");
  return null;
}

export default function DeskLoginPage() {
  return (
    <div className="mx-auto flex max-w-[420px] flex-col gap-6 py-10">
      <Suspense fallback={null}>
        <AlreadySignedIn />
      </Suspense>
      <h1 className="text-[36px] leading-tight">Sign in</h1>
      <p className="text-[15px] leading-relaxed text-ink-soft">For the HIMAYA student team only.</p>
      <SignInForm />
    </div>
  );
}
