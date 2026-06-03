import { useEffect, useState } from "react"
import { getInformation } from "../../../../api/admins/me.api"
import { FiArrowLeftCircle } from "react-icons/fi";
import { Link } from "react-router-dom";
import Personal from "./personal";
import Account from "./account";

function Information() {
  const [account, setAccount] = useState({})
  const [isLoading, setLoading] = useState(true)
  const [screen, setScreen] = useState("personal")
  useEffect(() => {
    const fetchApi = async () => {
      try {
        const response = await getInformation()
        if (response.status === 200) {
          setAccount(response.data.data)
          setLoading(false)
        }
      } catch (error) {
      }
    }
    fetchApi()
  }, [])
  if (isLoading) return <div>Loading...</div>
  return (
    <div>
      {/* {contextHolder} */}
      <div className="w-full bg-white p-4 pb-0 sticky top-0 left-0 right-0 border-b border-gray-200">
        <div className="flex justify-between items-center">
          <div className="flex items-center text-sm font-medium gap-x-1">
            <Link className="flex items-center" to={"/admin/mes/information"}>
              <FiArrowLeftCircle className="mr-2" />
              <h2 >Information</h2>
            </Link>
          </div>
          <div>
            <Link to={"/admin/mes/edit"} className="px-4 py-2 rounded-md mr-2 bg-orange-500">Change</Link>
          </div>
        </div>
        <div className="flex gap-x-4">
          <div className={`w-fit px-4 py-2 mt-1 border-b-2 hover:bg-gray-200 cursor-pointer rounded-tl-md rounded-tr-md ${screen === "personal" ? "border-orange-500" : "border-orange-200"}`} onClick={() => setScreen("personal")}>
            Personal information
          </div>
           <div className={`w-fit px-4 py-2 mt-1 border-b-2 hover:bg-gray-200 cursor-pointer rounded-tl-md rounded-tr-md ${screen === "account" ? "border-orange-500" : "border-orange-200"}`} onClick={() => setScreen("account")}>
            Account information
          </div>
        </div>
      </div>
      <div>
      {screen === "personal" ? <Personal account={account}/> : <Account account={account}/> }
      </div>
    </div>
  )
}
export default Information;