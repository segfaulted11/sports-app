import currency from "../assets/Currency.png"
function Navbar({coin}) {
  return (
  <div className="navbar mb-5 bg-base-300 shadow-sm">
  <div className="flex-1">
    <a className="btn btn-ghost text-xl">Sports-App</a>
  </div>
  <div className="flex-none">
    <button className="flex justify-between items-center gap-2 font-bold text-xl">
        {coin} Coins
<img src={currency} alt="" />
    </button>
  </div>
</div>
  )
}

export default Navbar