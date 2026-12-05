import { notFound } from "next/navigation";
import { LINEUP, getLineup } from "@/app/lineup";
import { LineupDetailPage, lineupMeta } from "@/app/lineup-pages";

export const dynamicParams = false;

export function generateStaticParams() {
  return LINEUP.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = getLineup((await params).slug);
  return p ? lineupMeta("en", p) : {};
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const p = getLineup((await params).slug);
  if (!p) notFound();
  return <LineupDetailPage lang="en" p={p} />;
}
