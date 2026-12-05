import { pageMeta } from "@/app/corp";
import { LineupPage } from "@/app/lineup-pages";

export const metadata = pageMeta("en", "lineup");

export default function Page() {
  return <LineupPage lang="en" />;
}
