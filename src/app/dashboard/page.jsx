"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/lib/api";
import { Spinner } from "@/components/ui/controls";
export default function Page() {
  const router = useRouter();
  useEffect(() => {
    api("/api/users/me").then(({ user }) => router.replace(user.role === "admin" ? "/dashboard/admin" : user.role === "vendor" ? "/dashboard/vendor" : "/dashboard/customer")).catch(() => router.replace("/signin"));
  }, []);
  return <Spinner label="Taking you to your dashboard…" />;
}
