import { useEffect, useState } from "react";
import { getBusinesses } from "../../../../api/admins/business.api";

import { FiArrowLeftCircle } from "react-icons/fi";
import { GoSearch } from "react-icons/go";
import { Link } from "react-router";




function Business() {
  const [businesses, setBusinesses] = useState([])
  const [isLoading, setLoading] = useState(true)

  useEffect(() => {
    const fetchApi = async () => {
      try {
        const response = await getBusinesses()
        if (response.status === 200) {
          setBusinesses(response.data.data)
          console.log(response.data.data)
        }
        setLoading(false)
      } catch (error) {
        console.log(error.response)
      }
    }
    fetchApi()
  }, [])


  if (isLoading) return <div>Loading...</div>

  return (
    <div>
      <div className="w-full bg-white p-4 ">
        <div className="flex justify-between items-center py-2">
          <Link to={"/admin/businesses"} className="flex items-center text-sm font-medium gap-x-1">
            <FiArrowLeftCircle className="mr-1" />
            <h2 >Business</h2>
          </Link>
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
                <th className="p-2 font-medium">Image</th>
                <th className="p-2 font-medium">Name</th>
                <th className="p-2 font-medium">Description</th>
                <th className="p-2 font-medium">Priority</th>
                <th className="p-2 font-medium">Trạng thái</th>
                <th className="p-2 font-medium">Detail</th>
              </tr>
            </thead>
            <tbody>
              {businesses.length > 0 && businesses?.map((business, index) => (
                <tr className="hover:bg-orange-200" key={index}>
                  <td className="p-2">
                    <input type="checkbox" name="" id="" />
                  </td>
                  <td className="p-2">
                    <div className="w-9 h-9 rounded-full overflow-hidden">
                      <img className="w-full h-full object-cover" src={FormData.image || "data:image/jpeg;base64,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"} alt="" />
                    </div>
                  </td>
                  <td className="p-2">
                    <div>{business.name}</div>
                  </td>
                  <td className="p-2">
                    <div>{business.description}</div>
                  </td>
                  <td>
                    <div>{business.priority}</div>
                  </td>
                  <td className="p-2">
                    <div>{business.isActive ? "Hoạt động" : "Ngừng hoạt động"}</div>
                  </td>
                  <td className="p-2">
                    <Link to={`/admin/businesses/${business._id}`} className="cursor-pointer text-orange-500 border-b border-gray-200">Xem chi tiết</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  )
}
export default Business;