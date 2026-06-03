import { useEffect, useState } from "react";
import { getAccounts } from "../../../../api/admins/account.api";
import { FiArrowLeftCircle } from "react-icons/fi";
import { GoSearch } from "react-icons/go";
import { Link } from "react-router";


function Account() {
  const [accounts, setAccouts] = useState([])
  const [isLoading, setLoading] = useState(true)

  useEffect(() => {
    const fetchApi = async () => {
      try {
        const response = await getAccounts()
        if (response.status === 200) {
          setAccouts(response.data.data)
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
      <div>
        <div className="w-full bg-white p-4 ">
          <div className="flex justify-between items-center py-2">
            <div className="flex items-center text-sm font-medium gap-x-1">
              <FiArrowLeftCircle className="mr-1" />
              <h2 >Account</h2>
            </div>
          </div>
        </div>
        <div className="p-4 bg-white m-4  mb-0 rounded-md">
          <div className="flex items-center border border-gray-200 w-fit rounded-lg overflow-hidden">
            <input type="text" placeholder="Search" className="border-r border-gray-200 px-2 py-1 focus:outline-none" />
            <div className="p-2 bg-gray-200">
              <GoSearch />
            </div>
          </div>
        </div>
        <div className="p-4">
          <div className="p-2 bg-white rounded-md">
            <table className="w-full">
              <thead className="text-left">
                <tr className="bg-gray-200">
                  <th className="p-2"><input type="checkbox" name="" id="" /></th>
                  <th className="p-2 font-medium">Name</th>
                  <th className="p-2 font-medium">Email</th>
                  <th className="p-2 font-medium">Quyền</th>
                  <th className="p-2 font-medium">Trạng thái</th>
                  <th className="p-2 font-medium">Detail</th>
                </tr>
              </thead>
              <tbody>
                {accounts.length > 0 && accounts?.map((account, index) => (
                  <tr className="hover:bg-orange-200" key={index}>
                    <td className="p-2">
                      <input type="checkbox" name="" id="" />
                    </td>
                    <td className="p-2">
                      <div>{account.name}</div>
                    </td>
                    <td className="p-2">
                      <div>{account.email}</div>
                    </td>
                     <td className="">
                      <div>{account.roleId?.name}</div>
                      </td  >
                    <td className="p-2">
                      <div>{account.isActive ? "Hoạt động" : "Ngừng hoạt động"}</div>
                    </td>
                    <td className="p-2">
                      <Link to={`/admin/accounts/${account._id}`} className="cursor-pointer text-orange-500 border-b border-gray-200">Xem chi tiết</Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
export default Account;