"use client";

import { useRouter, useSearchParams } from "next/navigation";

export function useQueryParam(key: string, defaultValue?: string) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const value = searchParams.get(key) || defaultValue;

  const setValue = (newValue: string) => {
    const params = new URLSearchParams(searchParams);
    params.set(key, newValue);

    router.push(`?${params.toString()}`);
  };

  return [value, setValue] as const;
}
