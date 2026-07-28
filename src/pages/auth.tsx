import { useState } from "react";
import Particles from "@tsparticles/react";
import { AnimatePresence } from "framer-motion";
import ForgotPass from "../components/auth/forgot-pass";
import SignIn from "../components/auth/sign-in";

export default function Auth() {
  const [view, setView] = useState("signin");

  return (
    <main className="relative flex min-h-screen w-full items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <Particles
          className="absolute inset-0"
          options={{
            background: {
              color: {
                value: "#09090b",
              },
            },
            particles: {
              number: {
                value: 70,
              },
              color: {
                value: ["#8b5cf6", "#f59e0b", "#ffffff"],
              },
              opacity: {
                value: {
                  min: 0.05,
                  max: 0.25,
                },
              },
              size: {
                value: {
                  min: 1,
                  max: 3,
                },
              },
              move: {
                enable: true,
                speed: 0.3,
              },
            },
          }}
        />

        <div className="absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-700/20 blur-[180px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle,transparent_35%,rgba(0,0,0,.82)_100%)]" />
      </div>

      <div className="relative w-full max-w-md px-5">
        <AnimatePresence mode="wait">
          {view === "signin" ? (
            <SignIn key="signin" setView={setView} />
          ) : (
            <ForgotPass key="forgot" setView={setView} />
          )}
        </AnimatePresence>
      </div>

      <div className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2 text-center text-xs text-zinc-500">
        <a href="https://qbitcraft.ir" target="_blank">Server Manager For qbitcraft.ir</a>
        <p className="mt-1 tracking-[0.3em] uppercase">version 2.0.0</p>
      </div>
    </main>
  );
}
