import { use, useState } from "react";
import AvailablePlayers from "./AvailablePlayers";
import SelectedPlayers from "./SelectedPlayers";

function Players({ playersPromise,coin, setCoin }) {
  const [selectedType, setselectedType] = useState("available");
  const playerData = use(playersPromise);
  const totalPlayers = playerData.length;

  //lifting state up to get the anticipated data from one child (AvailablePlayers) to the parent and then share it to the other child (SelectedPlayers) who needed it.
  const [selectedPlayers, setSelectedPlayers] =  useState([]);
  const handleSelectedPlayers = (player)=>{
setSelectedPlayers([...selectedPlayers,player])
  }

  return (
    <div>
      <div className="flex justify-between mb-3">
        <h1 className="text-3xl font-bold">
          {selectedType === "available"
            ? "Available Players"
            : "Selected Players ()"}
        </h1>
        <div>
          <button
            className={`btn ${selectedType === "available" ? "btn-error" : "btn-soft"} mr-2`}
            onClick={() => setselectedType("available")}
          >
            Available
          </button>
          <button
            className={`btn ${selectedType === "selected" ? "btn-error" : "btn-soft"} mr-2`}
            onClick={() => setselectedType("selected")}
          >
            Selected({selectedPlayers.length})
          </button>
        </div>
      </div>

      {selectedType === "available" ? (
        <div className="grid grid-cols-3 gap-2">
          {playerData.map((player, index) => (
            <AvailablePlayers coin ={coin}setCoin={setCoin} player={player} key={index} handleSelectedPlayers={handleSelectedPlayers}/>
          ))}
        </div>
      ) : (
        <SelectedPlayers 
        totalPlayers={totalPlayers}
        selectedPlayers={selectedPlayers}/>
      )}
    </div>
  );
}

export default Players;