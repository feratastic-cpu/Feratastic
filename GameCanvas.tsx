import { useEffect, useRef } from "react";
import Phaser from "phaser";
import type { Room } from "@colyseus/sdk";
import { OfficeScene } from "./OfficeScene";
export function GameCanvas({ room, userId }: { room: Room; userId: string }) {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!host.current) return;
    const game = new Phaser.Game({ type: Phaser.CANVAS, parent: host.current, width: 960, height: 640, backgroundColor: "#18282a", pixelArt: true, roundPixels: true, render: { antialias: false, pixelArt: true }, scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH }, scene: [] });
    game.events.once(Phaser.Core.Events.READY, () => { game.scene.add("Office", OfficeScene, false); game.scene.start("Office", { room, userId }); });
    return () => { game.destroy(true); };
  }, [room, userId]);
  return <div className="game-host-wrap"><div className="game-host" ref={host} aria-label="Kanvas permainan Pixel Office" /><div className="touch-pad-hint" aria-hidden="true">▲<br/>◀　●　▶<br/>▼</div></div>;
}
