import { redirect } from "next/navigation";

export default function NetworkGraphRedirect({
  searchParams,
}: {
  searchParams: { ticker?: string };
}) {
  const ticker = searchParams?.ticker || "NXTC";
  redirect(`/bot-radar?ticker=${ticker}`);
}
