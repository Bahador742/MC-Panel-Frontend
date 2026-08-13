import Particles from "@tsparticles/react";

function BackgroundScene() {
  return (
    <>
      <Particles
        className="absolute inset-0 pointer-events-none"
        options={{
          particles: {
            number: {
              value: 80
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
      {/* Background atmosphere */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        {/* ─────────────────────────────────────────
      DEEP SPACE ATMOSPHERE
  ───────────────────────────────────────── */}

        {/* Main nebula */}
        <div
          className="
      absolute
      right-[5%]
      bottom-[5%]
      h-[750px]
      w-[750px]
      rounded-full
      bg-[radial-gradient(circle,rgba(124,58,237,0.05)_0%,rgba(76,29,149,0.025)_25%,transparent_68%)]
      blur-3xl
    "
        />

        {/* Secondary blue/purple nebula */}
        <div
          className="
      absolute
      left-[5%]
      top-[10%]
      h-[500px]
      w-[700px]
      rounded-full
      bg-[radial-gradient(ellipse,rgba(59,130,246,0.018),transparent_70%)]
      blur-3xl
    "
        />

        {/* Small distant nebula */}
        <div
          className="
      absolute
      left-[45%]
      bottom-[5%]
      h-[300px]
      w-[500px]
      rounded-full
      bg-[radial-gradient(ellipse,rgba(139,92,246,0.018),transparent_70%)]
      blur-3xl
    "
        />

        {/* ─────────────────────────────────────────
      BLACK HOLE
  ───────────────────────────────────────── */}

        {/* Gravitational field */}
        <div
          className="
      absolute
      right-[15%]
      bottom-[14%]
      h-[280px]
      w-[280px]
      rounded-full
      bg-[radial-gradient(circle,black_0%,black_15%,rgba(139,92,246,0.07)_21%,rgba(139,92,246,0.035)_30%,rgba(139,92,246,0.01)_48%,transparent_70%)]
    "
        />

        {/* Accretion disk */}
        <div
          className="
      absolute
      right-[12%]
      bottom-[25%]
      h-[85px]
      w-[360px]
      rotate-[-18deg]
      rounded-[50%]
      border
      border-violet-400/[0.035]
      bg-[radial-gradient(ellipse,rgba(139,92,246,0.04),transparent_70%)]
      blur-[2px]
    "
        />

        {/* Inner disk */}
        <div
          className="
      absolute
      right-[16%]
      bottom-[28%]
      h-[28px]
      w-[220px]
      rotate-[-18deg]
      rounded-[50%]
      bg-[radial-gradient(ellipse,rgba(167,139,250,0.045),transparent_70%)]
      blur-[4px]
    "
        />

        {/* ─────────────────────────────────────────
      ORBITAL ARCS
  ───────────────────────────────────────── */}

        <div
          className="
      absolute
      right-[11%]
      bottom-[12%]
      h-[340px]
      w-[340px]
      rounded-full
      border
      border-violet-400/[0.018]
      rotate-[25deg]
    "
        />

        <div
          className="
      absolute
      right-[7%]
      bottom-[8%]
      h-[430px]
      w-[430px]
      rounded-full
      border
      border-violet-400/[0.012]
      rotate-[-15deg]
    "
        />

        {/* ─────────────────────────────────────────
      DISTANT GALAXIES
  ───────────────────────────────────────── */}

        <div
          className="
      absolute
      left-[16%]
      top-[18%]
      h-[3px]
      w-[3px]
      rounded-full
      bg-violet-300/20
      shadow-[0_0_18px_4px_rgba(139,92,246,0.035)]
    "
        />

        <div
          className="
      absolute
      left-[72%]
      top-[16%]
      h-[2px]
      w-[2px]
      rounded-full
      bg-blue-300/20
      shadow-[0_0_14px_3px_rgba(96,165,250,0.04)]
    "
        />

        <div
          className="
      absolute
      left-[38%]
      top-[72%]
      h-[2px]
      w-[2px]
      rounded-full
      bg-amber-300/15
      shadow-[0_0_14px_3px_rgba(245,158,11,0.025)]
    "
        />

        {/* ─────────────────────────────────────────
      CONSTELLATION
  ───────────────────────────────────────── */}

        <svg
          className="absolute left-[8%] top-[18%] h-[220px] w-[280px] opacity-[0.025]"
          viewBox="0 0 280 220"
          fill="none"
        >
          <path
            d="M20 40L90 80L145 35L210 95L255 65"
            stroke="white"
            strokeWidth="0.5"
          />

          <circle cx="20" cy="40" r="1.5" fill="white" />
          <circle cx="90" cy="80" r="1.5" fill="white" />
          <circle cx="145" cy="35" r="1.5" fill="white" />
          <circle cx="210" cy="95" r="1.5" fill="white" />
          <circle cx="255" cy="65" r="1.5" fill="white" />
        </svg>

        {/* ─────────────────────────────────────────
      DISTANT PLANET
  ───────────────────────────────────────── */}

        <div
          className="
      absolute
      -right-24
      top-[18%]
      h-[170px]
      w-[170px]
      rounded-full
      bg-[radial-gradient(circle_at_35%_35%,rgba(96,165,250,0.025),rgba(15,23,42,0.35)_45%,rgba(0,0,0,0.8)_75%)]
      blur-[1px]
    "
        />

        {/* Planet atmosphere */}
        <div
          className="
      absolute
      -right-28
      top-[17%]
      h-[180px]
      w-[180px]
      rounded-full
      border
      border-blue-400/[0.018]
      blur-[2px]
    "
        />

        {/* ─────────────────────────────────────────
      SHOOTING STAR
  ───────────────────────────────────────── */}

        <div
          className="
      absolute
      left-[58%]
      top-[18%]
      h-px
      w-20
      rotate-[28deg]
      bg-gradient-to-r
      from-transparent
      via-white/[0.08]
      to-transparent
    "
        />

        {/* ─────────────────────────────────────────
      SPACE DUST
  ───────────────────────────────────────── */}

        <div
          className="
      absolute
      inset-0
      opacity-[0.025]
      [background-image:radial-gradient(circle,white_0.5px,transparent_0.5px)]
      [background-size:42px_42px]
    "
        />

        {/* ─────────────────────────────────────────
      SUBTLE GRID
  ───────────────────────────────────────── */}

        <div
          className="
      absolute
      inset-0
      opacity-[0.018]
      [background-image:linear-gradient(rgba(255,255,255,.2)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.2)_1px,transparent_1px)]
      [background-size:80px_80px]
      [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]
    "
        />

        {/* Global vignette */}
        <div
          className="
      absolute
      inset-0
      bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(0,0,0,0.28)_100%)]
    "
        />
      </div>
    </>
  );
}

export default BackgroundScene;
