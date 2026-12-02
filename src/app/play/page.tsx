import GameCanvas from "@/components/cc/GameCanvas";
import Proto3D from "@/components/cc/Proto3D";
import { SettingsProvider } from "@/lib/settings-context";

export const metadata = {
  title: "CANDLE CLIMBER — Play",
  description: "Climb today's chart in 3D. Green candles hold, red candles crumble.",
};

// The 3D stage is the default game. Links that only the 2D chart game can honour
// (duels, referrals, a pinned archive date/symbol, the v1/v2 renderer flag) keep
// rendering the shipped Canvas game on the same URL, so every link already in the
// wild behaves exactly as before. The 2D game is also reachable at /play/classic.
const CLASSIC_ONLY_PARAMS = ["duel", "ref", "date", "source", "renderer", "symbol", "interval"];

export default async function PlayPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const needsClassic = CLASSIC_ONLY_PARAMS.some((key) => params[key] !== undefined);

  if (needsClassic) {
    return (
      <SettingsProvider>
        <GameCanvas />
      </SettingsProvider>
    );
  }

  return <Proto3D />;
}
