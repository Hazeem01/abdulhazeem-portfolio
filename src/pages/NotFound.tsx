import { PageIntro, TextLink } from "@/components/Shared";

export default function NotFound() {
  return <PageIntro label="404" title="Page not found"><TextLink href="/">Return home</TextLink></PageIntro>;
}
