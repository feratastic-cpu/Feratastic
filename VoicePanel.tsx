import { useEffect, useState } from "react";
import { Room, RoomEvent, createLocalAudioTrack } from "livekit-client";
import { getVoiceToken } from "../net/client";
export function VoicePanel({ code }: { code: string }) {
  const [room,setRoom]=useState<Room|null>(null); const [status,setStatus]=useState("Belum terhubung"); const [muted,setMuted]=useState(true);
  useEffect(()=>{let active=true;let current:Room|null=null;(async()=>{try{const auth=await getVoiceToken(code);if(!active)return;current=new Room({adaptiveStream:true,dynacast:true});current.on(RoomEvent.Disconnected,()=>setStatus("Terputus"));await current.connect(auth.serverUrl,auth.token);if(!active){await current.disconnect();return;}setRoom(current);setStatus("Terhubung");if(auth.canPublish){const track=await createLocalAudioTrack({echoCancellation:true,noiseSuppression:true,autoGainControl:true});await current.localParticipant.publishTrack(track);await current.localParticipant.setMicrophoneEnabled(false);}}catch(e){setStatus(e instanceof Error?e.message:"Voice tidak tersedia");}})();return()=>{active=false;void current?.disconnect();setRoom(null);};},[code]);
  const toggle=async()=>{if(!room)return;try{await room.localParticipant.setMicrophoneEnabled(muted);setMuted(!muted);}catch(e){setStatus(e instanceof Error?e.message:"Tidak dapat mengubah mikrofon");}};
  return <section className="voice-panel"><div><span className="live-dot"/> <strong>VOICE</strong><small>{status}</small></div><button className="small-button" onClick={()=>void toggle()} disabled={!room}>{muted?"UNMUTE":"MUTE"}</button></section>;
}
