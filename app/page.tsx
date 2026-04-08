import { CalendarProvider } from "./lib/CalendarContext";
import { TopAppBar } from "./components/TopAppBar";
import { SideNav } from "./components/SideNav";
import { MainCanvas } from "./components/MainCanvas";
import { Ledger } from "./components/Ledger";
import { CreateEntryModal } from "./components/CreateEntryModal";
import { SearchOverlay } from "./components/SearchOverlay";
import { SettingsPanel } from "./components/SettingsPanel";

export default function CalendarPage() {
  return (
    <CalendarProvider>
      <TopAppBar />

      <div className="flex min-h-screen pt-[72px] md:pt-24 overflow-x-hidden">
        <SideNav />

        <MainCanvas />

        <Ledger />
      </div>

      {/* Overlays */}
      <CreateEntryModal />
      <SearchOverlay />
      <SettingsPanel />
    </CalendarProvider>
  );
}
