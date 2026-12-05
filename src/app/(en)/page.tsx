import { HomePage, pageMeta } from "@/app/corp";

export const metadata = pageMeta("en", "home");

export default function Page() {
  return <HomePage lang="en" />;
}
