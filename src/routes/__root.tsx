import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet, Link, createRootRouteWithContext, useRouter,
  HeadContent, Scripts,
} from "@tanstack/react-router";
import appCss from "../styles.css?url";
import { CustomCursor, Loader } from "@/components/Cursor";
import { AuthProvider } from "@/hooks/use-auth";
import { CartProvider } from "@/lib/cart";
import { Toaster } from "@/components/ui/sonner";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <p className="text-[10px] uppercase tracking-[0.5em] text-accent">Error 404</p>
        <h1 className="mt-4 font-display text-7xl text-foreground">Lost in space</h1>
        <p className="mt-4 text-sm text-muted-foreground">
          The page you seek has drifted beyond our atelier.
        </p>
        <div className="mt-8">
          <Link to="/" className="inline-flex items-center gap-2 border-b border-accent pb-1 text-xs uppercase tracking-[0.3em] text-foreground hover:text-accent">
            Return Home →
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-3xl text-foreground">Something interrupted us</h1>
        <p className="mt-2 text-sm text-muted-foreground">{error.message}</p>
        <div className="mt-6 flex justify-center gap-3">
          <button onClick={() => { router.invalidate(); reset(); }} className="border border-accent px-5 py-2 text-xs uppercase tracking-[0.3em] text-accent">
            Try again
          </button>
          <a href="/" className="border border-border px-5 py-2 text-xs uppercase tracking-[0.3em] text-foreground">Home</a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "EASTERN — Luxury Furniture & Interior Atelier" },
      { name: "description", content: "Heirloom-quality luxury furniture, bespoke interiors and craftsmanship by EASTERN. Sofas, kitchens, bedrooms and bespoke pieces." },
      { property: "og:title", content: "EASTERN — Luxury Furniture" },
      { property: "og:description", content: "Heirloom-quality luxury furniture and bespoke interiors." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600&family=Inter:wght@300;400;500;600&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head><HeadContent /></head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <CartProvider>
          <Loader />
          <CustomCursor />
          <Outlet />
          <Toaster />
        </CartProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}
