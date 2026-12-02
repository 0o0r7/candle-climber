import GameCanvas from "@/components/cc/GameCanvas";
import { SettingsProvider } from "@/lib/settings-context";

export const metadata = {
  title: "CANDLE CLIMBER — Classic 2D",
  description: "The original Canvas 2D chart platformer. Green candles hold, red candles crumble.",
};

export default function ClassicPlayPage() {
  return (
    <SettingsProvider>
      <GameCanvas />
    </SettingsProvider>
  );
}
