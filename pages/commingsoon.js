import { useRouter } from "next/router";
import { useEffect } from "react";

// This old page now points to the tournaments list.
export default function ComingSoon() {
  const router = useRouter();
  useEffect(() => {
    router.replace("/tournaments/");
  }, [router]);
  return null;
}
