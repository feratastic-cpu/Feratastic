import Phaser from "phaser";
import type { Room } from "@colyseus/sdk";
import type { Direction } from "@pixel-office/shared";

type PlayerLike = { userId: string; displayName: string; avatar: string; x: number; y: number; direction: Direction; moving: boolean; isAdmin: boolean; isSeated: boolean; isSpectator: boolean };
type PlayerMap = Map<string, PlayerLike> & { onAdd: (callback: (player: PlayerLike, sessionId: string) => void) => unknown; onRemove: (callback: (player: PlayerLike, sessionId: string) => void) => unknown };
type RoomLike = Room & { state: { players: PlayerMap; meetingActive: boolean } };
const COLORS: Record<string, number> = { sage: 0x8bc6a3, coral: 0xf08d79, sky: 0x82bde8, violet: 0xb49be5, amber: 0xe6bb62 };

export class OfficeScene extends Phaser.Scene {
  private room!: RoomLike;
  private localUserId = "";
  private sprites = new Map<string, Phaser.GameObjects.Container>();
  private cursors!: Phaser.Types.Input.Keyboard.CursorKeys;
  private wasd!: Record<string, Phaser.Input.Keyboard.Key>;
  private touchVector = { x: 0, y: 0 };
  private moveSendAt = 0;
  private chatBubbles = new Map<string, { node: Phaser.GameObjects.Container; until: number }>();
  constructor() { super("Office"); }
  init(data: { room: Room; userId: string }) { this.room = data.room as RoomLike; this.localUserId = data.userId; }
  create() {
    this.cameras.main.setBackgroundColor("#18282a"); this.drawOffice();
    this.cursors = this.input.keyboard!.createCursorKeys();
    this.wasd = this.input.keyboard!.addKeys("W,A,S,D") as Record<string, Phaser.Input.Keyboard.Key>;
    this.input.on("pointermove", (pointer: Phaser.Input.Pointer) => {
      if (pointer.isDown && pointer.x < 150 && pointer.y > this.scale.height - 160) this.setTouchVector(pointer.x, pointer.y);
    });
    this.input.on("pointerup", () => { this.touchVector = { x: 0, y: 0 }; });
    this.room.state.players.onAdd((player, sessionId) => this.addPlayer(sessionId, player));
    this.room.state.players.onRemove((_player, sessionId) => { this.sprites.get(sessionId)?.destroy(); this.sprites.delete(sessionId); });
    this.room.state.players.forEach((p, id) => this.addPlayer(id, p));
    this.room.onMessage("chat", (message: { userId: string; text: string }) => this.showBubble(message.userId, message.text));
    this.scale.on("resize", () => this.cameras.main.setViewport(0, 0, this.scale.width, this.scale.height));
  }
  private drawOffice() {
    const g = this.add.graphics();
    g.fillStyle(0x203638); g.fillRect(0,0,960,640);
    for (let y=24; y<616; y+=32) for (let x=24; x<936; x+=32) { g.fillStyle(((x+y)/32)%2===0?0x294447:0x2c494b); g.fillRect(x,y,30,30); }
    g.fillStyle(0x6b513b); g.fillRect(48,48,864,26); g.fillStyle(0x9b7851); g.fillRect(48,48,864,5);
    // Reception / desks
    this.drawDesk(g, 125,130,150,64); this.drawDesk(g, 685,130,150,64);
    this.drawDesk(g, 120,480,160,58); this.drawDesk(g, 680,480,160,58);
    // Meeting table and chairs
    g.fillStyle(0x805b3c); g.fillRoundedRect(350,245,260,150,16); g.fillStyle(0xb18558); g.fillRoundedRect(358,253,244,134,12);
    for (const [x,y] of [[390,220],[480,220],[570,220],[390,410],[480,410],[570,410],[330,315],[630,315],[480,185]]) { g.fillStyle(0x5a4140); g.fillRoundedRect(x-17,y-13,34,28,5); g.fillStyle(0xb88961); g.fillRect(x-12,y-9,24,5); }
    // Plants
    for (const [x,y] of [[80,90],[880,90],[80,550],[880,550]]) { g.fillStyle(0x9c744a); g.fillRect(x-9,y,18,14); g.fillStyle(0x69a879); g.fillRect(x-12,y-15,24,17); g.fillStyle(0x91c68a); g.fillRect(x-3,y-23,7,14); }
    g.fillStyle(0xe7d49b); g.fillRect(430,66,100,4); g.fillStyle(0x203638); g.fillRect(434,70,92,15);
    this.add.text(480,76,"PIXEL OFFICE",{fontFamily:"monospace",fontSize:"10px",color:"#f0dfb6"}).setOrigin(.5);
    this.cameras.main.setBounds(0,0,960,640); this.cameras.main.setZoom(Math.min(this.scale.width/960, this.scale.height/640, 1));
  }
  private drawDesk(g: Phaser.GameObjects.Graphics,x:number,y:number,w:number,h:number) { g.fillStyle(0x654832);g.fillRect(x,y,w,h);g.fillStyle(0xa77b50);g.fillRect(x,y,w,7);g.fillStyle(0x3d3029);g.fillRect(x+8,y+h,w-16,8); }
  private addPlayer(id: string, player: PlayerLike) {
    const container = this.add.container(player.x, player.y);
    const shadow = this.add.ellipse(0,12,27,9,0x10191a,.45);
    const body = this.add.rectangle(0,0,17,19,COLORS[player.avatar] ?? COLORS.sage).setStrokeStyle(2,0x243236);
    const head = this.add.rectangle(0,-14,16,14,0xf0c9a2).setStrokeStyle(2,0x243236);
    const hair = this.add.rectangle(0,-20,16,5,0x49352e);
    const name = this.add.text(0,-34,player.displayName,{fontFamily:"monospace",fontSize:"9px",color:"#fff5d9",backgroundColor:"#172629",padding:{x:4,y:2}}).setOrigin(.5,1);
    const badge = player.isAdmin ? this.add.text(0,-47,"★ HOST",{fontFamily:"monospace",fontSize:"8px",color:"#f2d48a"}).setOrigin(.5,1) : null;
    container.add([shadow,body,head,hair,name,...(badge?[badge]:[])]); container.setDepth(player.y);
    this.sprites.set(id,container);
  }
  private setTouchVector(x:number,y:number) { const cx=76,cy=this.scale.height-82; const dx=x-cx,dy=y-cy; const mag=Math.max(1,Math.hypot(dx,dy)); this.touchVector={x:dx/mag,y:dy/mag}; }
  private showBubble(userId:string,text:string) {
    const entry=[...this.room.state.players.entries()].find(([,p])=>p.userId===userId); if(!entry)return;
    const [sessionId,p]=entry; const sprite=this.sprites.get(sessionId); if(!sprite)return;
    const bubble=this.add.container(0,-58); const label=this.add.text(0,0,text.slice(0,90),{fontFamily:"monospace",fontSize:"9px",color:"#1d2b2d",backgroundColor:"#fff4d5",padding:{x:7,y:5},wordWrap:{width:150}}).setOrigin(.5,1);
    const tail=this.add.triangle(0,3,0,0,10,0,5,6,0xfff4d5); bubble.add([label,tail]); sprite.add(bubble); this.chatBubbles.get(sessionId)?.node.destroy(); this.chatBubbles.set(sessionId,{node:bubble,until:this.time.now+3500});
  }
  update(time:number) {
    const dx=(this.cursors.right.isDown||this.wasd.D.isDown?1:0)-(this.cursors.left.isDown||this.wasd.A.isDown?1:0)+this.touchVector.x;
    const dy=(this.cursors.down.isDown||this.wasd.S.isDown?1:0)-(this.cursors.up.isDown||this.wasd.W.isDown?1:0)+this.touchVector.y;
    const mag=Math.hypot(dx,dy); const moving=mag>.1; const local=[...this.room.state.players.entries()].find(([,p])=>p.userId===this.localUserId);
    if(local && moving && !this.room.state.meetingActive) {
      const speed=2.5; const x=local[1].x+(dx/mag)*speed; const y=local[1].y+(dy/mag)*speed;
      const direction:Direction=Math.abs(dx)>Math.abs(dy)?(dx>0?"right":"left"):(dy>0?"down":"up");
      if(time-this.moveSendAt>50) { this.room.send("move",{dx:dx/mag,dy:dy/mag,direction,moving:true}); this.moveSendAt=time; }
    } else if(local && !moving && time-this.moveSendAt>180) { this.room.send("move",{dx:0,dy:0,direction:local[1].direction,moving:false}); this.moveSendAt=time; }
    for(const [id,p] of this.room.state.players.entries()) { const sprite=this.sprites.get(id); if(sprite){sprite.setPosition(p.x,p.y);sprite.setDepth(p.y); const body=sprite.list[1] as Phaser.GameObjects.Rectangle; body.setFillStyle(COLORS[p.avatar]??COLORS.sage); body.setAlpha(p.isSpectator?.65:1);}}
    for(const [id,b] of this.chatBubbles) if(time>b.until){b.node.destroy();this.chatBubbles.delete(id);}
  }
}
