"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { api } from "@/app/lib/api";
import { Spinner } from "@/app/components/ui/controls";
export default function Page() {
  const router = useRouter();
  useEffect(() => {
    api("/api/users/me").then(({ user }) => router.replace(user.role === "admin" ? "/dashboard/admin" : user.role === "vendor" ? "/dashboard/vendor" : "/dashboard/customer")).catch(() => router.replace("/login"));
  }, []);
  return <Spinner label="Taking you to your dashboard…" />;
}
