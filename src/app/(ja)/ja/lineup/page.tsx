import { pageMeta } from "@/app/corp";
import { LineupPage } from "@/app/lineup-pages";

export const metadata = pageMeta("ja", "lineup");

export default function Page() {
  return <LineupPage lang="ja" />;
}
