import { redirect } from "next/navigation";
import { isAuthenticated } from "@/lib/auth";
import { FamiljearkivShell } from "@/components/familjearkiv/shell";

// Private, per-request content: never prerender it into static HTML.
export const dynamic = "force-dynamic";

export default async function FamiljearkivLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const authed = await isAuthenticated();
  if (!authed) redirect("/logga-in");

  return <FamiljearkivShell>{children}</FamiljearkivShell>;
}
