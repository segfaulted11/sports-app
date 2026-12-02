import { Suspense, useState } from "react";
import Navbar from "./Components/Navbar";
import Players from "./Components/Players";

const fetchPlayer = async()=>{
  const res = await fetch("/data.json");
  return res.json();
}

function App() {
  const playersPromise = fetchPlayer();
  const [coin,setCoin]= useState(5000);
  return <>
  <Navbar coin={coin}/>
  <Suspense fallback={<span className="loading loading-spinner loading-xl"></span>
}>
  <Players playersPromise={playersPromise} coin={coin} setCoin={setCoin}/>
  </Suspense>
  </>;
}

export default App;
