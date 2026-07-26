import Particles from "@tsparticles/react";
import { PacmanLoader } from "react-spinners";

function MainLoading() {
  return (
    <main className="relative flex h-screen items-center justify-center overflow-hidden bg-[#09090b]">
      <div className="absolute inset-0">
        <Particles
          className="absolute inset-0"
          options={{
            particles: {
              number: {
                value: 70,
              },
              color: {
                value: ["#8b5cf6", "#ffffff"],
              },
              opacity: {
                value: {
                  min: 0.05,
                  max: 0.18,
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
      </div>

      <PacmanLoader color="white" />
    </main>
  );
}

export default MainLoading;
