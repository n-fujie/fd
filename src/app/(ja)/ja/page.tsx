import { HomePage, pageMeta } from "@/app/corp";

export const metadata = pageMeta("ja", "home");

export default function Page() {
  return <HomePage lang="ja" />;
}
