import { useState } from "react";
import { useAppState } from "../state";
import { getSession, createWorld, joinWorld, connectRoom } from "../net/client";
import { Lobby } from "./Lobby";
import { Office } from "./Office";
export function App(){
  const state=useAppState(); const [room,setRoom]=useState<Awaited<ReturnType<typeof connectRoom>>|null>(null); const [busy,setBusy]=useState(false); const [error,setError]=useState("");
  async function enter(mode:"create"|"join",code?:string){setBusy(true);setError("");try{const session=await getSession();let result;if(mode==="create")result=await createWorld({displayName:state.displayName,avatar:state.avatar});else result=await joinWorld(code!,{displayName:state.displayName,avatar:state.avatar});const joined=await connectRoom(result.roomId,result.code,{displayName:state.displayName,avatar:state.avatar});state.set({screen:"office",worldCode:result.code,userId:session.userId,accessToken:session.accessToken});setRoom(joined);}catch(e){setError(e instanceof Error?e.message:"Terjadi kesalahan.");}finally{setBusy(false);}}
  function leave(){void room?.leave();setRoom(null);state.set({screen:"lobby",worldCode:""});}
  return <main className="app-shell">{state.screen==="lobby"||!room?<Lobby onCreate={()=>void enter("create")} onJoin={code=>void enter("join",code)} busy={busy} error={error}/>:<Office room={room} onLeave={leave}/>}</main>;
}
