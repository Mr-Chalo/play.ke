import { useRouter } from "next/router";
import { useEffect } from "react";

// Sign-in now lives on the profile page.
export default function Login() {
  const router = useRouter();
  useEffect(() => {
    router.replace("/profile/");
  }, [router]);
  return null;
}
