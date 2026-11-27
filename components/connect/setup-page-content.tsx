
"use client";

import { useSearchParams } from "next/navigation";
import SetupForm from "@/components/connect/setup-form";

export default function SetupPageContent() {
  const searchParams = useSearchParams();

  const providerId = searchParams.get("provider") ?? "";
  const providerName = searchParams.get("name") ?? "";
  const category = searchParams.get("category") ?? "";
  const method = searchParams.get("method") ?? "";

  return (
    <SetupForm
      providerId={providerId}
      providerName={providerName}
      category={category}
      method={method}
    />
  );
}
