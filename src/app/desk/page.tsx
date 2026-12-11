import { Suspense } from "react";
import { redirect } from "next/navigation";
import { createDeskClient } from "@/lib/supabase/server";
import { signOut } from "./actions";
import { DeskTable, type DeskRow } from "./DeskTable";

function SignOutButton() {
  return (
    <form action={signOut}>
      <button type="submit" className="btn btn-text min-h-[44px]">
        Sign out
      </button>
    </form>
  );
}

async function Desk() {
  const supabase = await createDeskClient();
  if (!supabase) redirect("/desk/login");

  // Verified on the auth server's signing keys; never getSession().
  const { data: auth } = await supabase.auth.getClaims();
  const userId = auth?.claims?.sub;
  if (!userId) redirect("/desk/login");

  const { data: staffRow } = await supabase.from("staff").select("user_id").eq("user_id", userId).maybeSingle();
  if (!staffRow) {
    return (
      <div className="mx-auto flex max-w-[460px] flex-col items-start gap-5 py-10">
        <h1 className="text-[32px] leading-tight">This account does not have desk access</h1>
        <p className="text-[15px] leading-relaxed text-ink-soft">Ask the team lead to add you to the staff list.</p>
        <SignOutButton />
      </div>
    );
  }

  const { data, error } = await supabase
    .from("inquiries")
    .select("id, created_at, name, email, visit_date, guests, item_type, status")
    .order("created_at", { ascending: false });

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-[32px] leading-tight lg:text-[40px]">Inquiries</h1>
        <SignOutButton />
      </div>
      {error ? (
        <p role="alert" className="rounded-[10px] border border-terracotta/50 bg-[#f7e9de] px-4 py-3 text-[15px]">
          Could not load inquiries. Refresh the page to try again.
        </p>
      ) : (
        <DeskTable rows={(data ?? []) as DeskRow[]} />
      )}
    </div>
  );
}

export default function DeskPage() {
  return (
    <Suspense fallback={<p className="py-10 text-[15px] text-ink-soft">Loading inquiries…</p>}>
      <Desk />
    </Suspense>
  );
}
