import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/landing";
import { pageMeta } from "@/components/page-meta";

export const Route = createFileRoute("/")({
  head: () => pageMeta("AI Virtual Fitting Rooms for Physical Retail", "Try before you buy, without changing. FITTORA brings AI-powered virtual fitting and retail intelligence to clothing stores."),
  component: LandingPage,
});
