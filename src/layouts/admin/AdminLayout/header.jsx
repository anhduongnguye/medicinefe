
import { useSelector } from "react-redux";
function Header() {
  // const adminRole = useSelector((state) => state.adminRole.role)
  const account = useSelector((state) => state.account.account)
  return (<header className="h-16 bg-[linear-gradient(-30deg,#f57f20,#d62b08)] 
flex justify-between items-center fixed top-0 w-full px-6 
border-b border-gray-200 shadow-sm">

    {/* Logo text */}
    <div className="flex items-center">
      <h1 className="text-white text-xl font-bold tracking-wider ml-12
    drop-shadow-md hover:scale-105 transition duration-200 cursor-pointer">
        HueCIT
      </h1>
    </div>

    {/* User */}
    <div className="flex items-center gap-4">
      <div className="flex items-center gap-2 bg-white/20 px-4 py-1.5 rounded-full backdrop-blur-md hover:bg-white/30 transition">
        <div className="w-8 h-8 rounded-full bg-white text-orange-600 flex items-center justify-center font-bold">
          {account.name?.charAt(0).toUpperCase()}
        </div>
        <h1 className="text-white font-medium text-sm">
          {account.name}
        </h1>
      </div>
    </div>

  </header>
  )
}
export default Header;




// const count = useSelector((state) => state.counter.value);
//   const dispatch = useDispatch()
//   console.log(count)

//   const handleX = () => {
//     console.log("giau")
//     // dispatch(increment())
//     // dispatch(incrementByAmount({value: Number(5)}))

//   }



//   import { useSelector, useDispatch } from 'react-redux';
// import { increment, incrementByAmount } from "../../../features/counter/counterSlice";