import { useRouter } from "next/router";
import { useEffect } from "react";

// Sign-up now lives on the profile page.
export default function Signup() {
  const router = useRouter();
  useEffect(() => {
    router.replace("/profile/");
  }, [router]);
  return null;
}
