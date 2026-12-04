"use client";

import { useMemo } from "react";
import { upcoming } from "@/lib/schedule";
import { useToday } from "@/lib/useToday";

// Upcoming gatherings from today, empty during server render.
export function useAgenda() {
  const today = useToday();
  return useMemo(() => (today ? upcoming(today) : []), [today]);
}
