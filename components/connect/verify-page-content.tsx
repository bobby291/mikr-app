
"use client";

import { useSearchParams } from "next/navigation";
import VerifyForm from "@/components/connect/verify-form";

export default function VerifyPageContent() {
  const searchParams = useSearchParams();

  const providerId = searchParams.get("provider") ?? "";
  const providerName = searchParams.get("name") ?? "";
  const category = searchParams.get("category") ?? "";
  const method = searchParams.get("method") ?? "";

  return (
    <VerifyForm
      providerId={providerId}
      providerName={providerName}
      category={category}
      method={method}
    />
  );
}
