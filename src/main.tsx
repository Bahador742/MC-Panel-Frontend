import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ParticlesProvider } from "@tsparticles/react";
import App from "./App.tsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { SkeletonTheme } from "react-loading-skeleton";

async function registerParticles(engine: any) {
  const { loadSlim } = await import("@tsparticles/slim");

  await Promise.all([loadSlim(engine)]);
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: false,
    },
  },
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <QueryClientProvider client={queryClient}>
        <ParticlesProvider init={registerParticles}>
          <SkeletonTheme baseColor="#18181b" highlightColor="#27272a">
            <App />
          </SkeletonTheme>
        </ParticlesProvider>
      </QueryClientProvider>
    </BrowserRouter>
  </StrictMode>,
);
