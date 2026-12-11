"use server";

import { redirect } from "next/navigation";
import { refresh } from "next/cache";
import { createDeskClient } from "@/lib/supabase/server";

export type SignInState = { error?: string };

export async function signIn(_prev: SignInState, formData: FormData): Promise<SignInState> {
  const supabase = await createDeskClient();
  if (!supabase) return { error: "The desk is not connected to Supabase." };
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (!email || !password) return { error: "Email or password is incorrect." };
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error: "Email or password is incorrect." };
  redirect("/desk");
}

export async function signOut() {
  const supabase = await createDeskClient();
  if (supabase) await supabase.auth.signOut();
  redirect("/desk/login");
}

const STATUSES = new Set(["new", "confirmed", "declined"]);
const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Every change runs as the signed-in user, so RLS decides whether it is allowed. */
async function staffClient() {
  const supabase = await createDeskClient();
  if (!supabase) redirect("/desk/login");
  const { data } = await supabase.auth.getClaims();
  if (!data?.claims?.sub) redirect("/desk/login");
  return supabase;
}

export type DeskResult = { ok: boolean; message?: string };

export async function setStatus(id: string, status: string): Promise<DeskResult> {
  if (!UUID.test(id) || !STATUSES.has(status)) return { ok: false, message: "That change is not allowed." };
  const supabase = await staffClient();
  const { error, count } = await supabase.from("inquiries").update({ status }, { count: "exact" }).eq("id", id);
  refresh();
  if (error || count === 0) return { ok: false, message: "Could not update the status. Refresh and try again." };
  return { ok: true };
}

export async function deleteInquiry(id: string): Promise<DeskResult> {
  if (!UUID.test(id)) return { ok: false, message: "That change is not allowed." };
  const supabase = await staffClient();
  const { error, count } = await supabase.from("inquiries").delete({ count: "exact" }).eq("id", id);
  refresh();
  if (error || count === 0) return { ok: false, message: "Could not delete the inquiry. Refresh and try again." };
  return { ok: true };
}

export async function deleteAllDemo(): Promise<DeskResult> {
  const supabase = await staffClient();
  const { error, count } = await supabase.from("inquiries").delete({ count: "exact" }).eq("is_demo", true);
  refresh();
  if (error) return { ok: false, message: "Could not delete the demo inquiries. Refresh and try again." };
  return { ok: true, message: `Deleted ${count ?? 0} demo ${count === 1 ? "inquiry" : "inquiries"}.` };
}
