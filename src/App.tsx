import { waypoints } from "./content";
import { useActiveSection } from "./hooks/useActiveSection";
import { LapHUD } from "./components/LapHUD";
import { RinkLine } from "./components/RinkLine";
import { DropIn } from "./sections/DropIn";
import { LineUp } from "./sections/LineUp";
import { BuildingSpeed } from "./sections/BuildingSpeed";
import { TheSpot } from "./sections/TheSpot";
import { Toolkit } from "./sections/Toolkit";
import { OffTheClock } from "./sections/OffTheClock";
import { CoolDown } from "./sections/CoolDown";

export default function App() {
  const ids = waypoints.map((w) => w.id);
  const activeId = useActiveSection(ids);

  return (
    <>
      {/* keyboard users can jump straight to the content */}
      <a
        href="#drop-in"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-amber focus:px-4 focus:py-2 focus:font-semibold focus:text-asphalt"
      >
        Skip to content
      </a>

      <LapHUD activeId={activeId} />

      {/* The rink line lives behind the sections and spans all of them. */}
      <div className="relative">
        <RinkLine activeId={activeId} />
        <main className="relative z-10">
          <DropIn />
          <LineUp />
          <BuildingSpeed />
          <TheSpot />
          <Toolkit />
          <OffTheClock />
          <CoolDown />
        </main>
      </div>
    </>
  );
}
