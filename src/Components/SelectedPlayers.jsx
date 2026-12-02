
function SelectedPlayers({selectedPlayers,totalPlayers}) {
  console.log('selectedplayers',selectedPlayers)
  return (
    <div>
<h1 className="text-3xl">Selected({selectedPlayers.length}/{totalPlayers})</h1>
<div className="grid grid-cols-3">
{
  selectedPlayers.map((eachPlayer,ind)=><div className="card bg-red-400 w-96 shadow-sm" key={ind}>
  <figure>
    <img
      src={eachPlayer.image}
      alt="players" className="w-50 h-50"/>
  </figure>
  <div className="card-body">
    <h2 className="card-title">{eachPlayer.playerName}</h2>
    <p>{eachPlayer.playerCountry}</p>
    <div className="card-actions justify-end">
      <button className="btn btn-primary">Remove Player!</button>
    </div>
  </div>
</div>)
}
</div>
    </div>
  )
}

export default SelectedPlayers