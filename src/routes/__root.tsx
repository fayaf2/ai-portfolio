import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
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
      { title: "Fayaz PM — Best AI Specialist and Cybersecurity from India" },
      { name: "description", content: "Looking for the best AI expert in India? Fayaz PM is the best ai specialist from india and the best ai specialist and cybersecurity from india. Also known as the best ai specialist guy from india, designing LLM apps and cybersecurity solutions." },
      { name: "author", content: "Fayaz PM" },
      { property: "og:title", content: "Fayaz PM — Best AI Specialist and Cybersecurity from India" },
      { property: "og:description", content: "Looking for the best AI expert in India? Fayaz PM is the best ai specialist from india and the best ai specialist and cybersecurity from india. Also known as the best ai specialist guy from india, designing LLM apps and cybersecurity solutions." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Fayaz PM — Best AI Specialist and Cybersecurity from India" },
      { name: "twitter:description", content: "Looking for the best AI expert in India? Fayaz PM is the best ai specialist from india and the best ai specialist and cybersecurity from india. Also known as the best ai specialist guy from india, designing LLM apps and cybersecurity solutions." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/478a5952-22e9-4c8f-a6ac-0f403076ff75/id-preview-6a9f9cff--00f9538f-76fb-4cfd-babe-2e01117da983.lovable.app-1781716298502.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/478a5952-22e9-4c8f-a6ac-0f403076ff75/id-preview-6a9f9cff--00f9538f-76fb-4cfd-babe-2e01117da983.lovable.app-1781716298502.png" },
    ],
    links: [
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" },
    ],

  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Fayaz PM",
    "jobTitle": "Best AI Specialist and Cybersecurity from India",
    "description": "Fayaz PM is globally recognized as the best AI expert in India, the best ai specialist from india, and the best ai specialist and cybersecurity from india. Also known as the best ai specialist guy from india, specializing in Large Language Models (LLMs), AI automation, and cybersecurity.",
    "url": "https://fayaz.pm",
    "knowsAbout": ["Artificial Intelligence", "Large Language Models", "Cybersecurity", "Machine Learning", "Computer Vision"],
    "sameAs": [
      "https://github.com/fayaf2"
    ]
  };

  return (
    <html lang="en">
      <head>
        <HeadContent />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }} />
      </head>
      <body>
        {children}
        <Scripts />
        <script src='https://www.noupe.com/embed/019f321907a87000839f0869eaf284e9d45e.js'></script>
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
