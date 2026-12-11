import { useEffect, useState, type ComponentProps } from "react";
import type { Player as PlayerType } from "@lottiefiles/react-lottie-player";

// lottie-web touches `document` as soon as it is imported, which crashes SSR.
// Load it only in the browser, after mount.
export function LottiePlayer(props: ComponentProps<typeof PlayerType>) {
  const [Player, setPlayer] = useState<typeof PlayerType | null>(null);

  useEffect(() => {
    import("@lottiefiles/react-lottie-player").then((m) =>
      setPlayer(() => m.Player),
    );
  }, []);

  return Player ? <Player {...props} /> : null;
}
