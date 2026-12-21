import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Outlet, Link, createRootRouteWithContext, useRouter, HeadContent, Scripts, type ErrorComponentProps } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import { ArrowLeft } from "lucide-react";
import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Toaster } from "@/components/ui/sonner";
import { DemoStoreProvider } from "@/lib/demo-store";
import { Brand } from "@/components/brand";

function NotFoundComponent() {
  return (
    <main className="grid min-h-screen place-items-center bg-background px-6">
      <div className="max-w-lg text-center">
        <Brand className="mb-16 justify-center" />
        <p className="mb-4 text-xs font-medium uppercase tracking-[0.25em] text-gold">Error 404</p>
        <h1 className="text-5xl font-medium tracking-[-0.05em]">This page is out of style.</h1>
        <p className="mt-5 leading-7 text-muted-foreground">The page you’re looking for doesn’t exist or has moved.</p>
        <Link to="/" className="mt-8 inline-flex h-12 items-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground"><ArrowLeft className="size-4" />Back to FITTORA</Link>
      </div>
    </main>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => { reportLovableError(error, { boundary: "tanstack_root_error_component" }); }, [error]);
  return (
    <main className="grid min-h-screen place-items-center bg-background px-6">
      <div className="max-w-md text-center">
        <h1 className="text-3xl font-medium tracking-tight">This page didn’t load</h1>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">Something interrupted the experience. Please try again.</p>
        <button onClick={() => { router.invalidate(); reset(); }} className="mt-6 h-11 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground">Try again</button>
      </div>
    </main>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "FITTORA — AI-Powered Virtual Fitting Rooms" },
      { name: "description", content: "Turn your clothing store into a smart shopping experience with AI-powered virtual fitting technology." },
      { property: "og:title", content: "FITTORA — AI-Powered Virtual Fitting Rooms" },
      { property: "og:description", content: "The virtual fitting room built for exceptional physical retail." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;450;500;550;600;650;700&display=swap" },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return <html lang="en"><head><HeadContent /></head><body>{children}<Scripts /></body></html>;
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <DemoStoreProvider><Outlet /><Toaster position="bottom-right" /></DemoStoreProvider>
    </QueryClientProvider>
  );
}
