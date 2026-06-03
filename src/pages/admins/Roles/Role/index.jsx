import { useEffect, useState } from "react";
import { getRoles } from "../../../../api/admins/role.api";
import { useNavigate } from "react-router-dom";
import { FiArrowLeftCircle } from "react-icons/fi";
import { GoSearch } from "react-icons/go";

function Role() {
  const [roles, setRoles] = useState([])
  const [isLoading, setLoading] = useState(true)
  const navigate = useNavigate()

  useEffect(() => {
    const fetchApi = async () => {
      try {
        const response = await getRoles()
        if (response.status === 200) {
          setRoles(response.data.data)
          setLoading(false)
        }
      } catch (error) {

      }
    }
    fetchApi()
  }, [])

  const handleClick_detail = (roleId) => {
    navigate(`/admin/roles/${roleId}`)
  }

  if (isLoading) return <div>Loading...</div>

  return (
    <>
      <div>
        <div className="w-full bg-white p-4 ">
          <div className="flex justify-between items-center py-2">
            <div className="flex items-center text-sm font-medium gap-x-1">
              <FiArrowLeftCircle className="mr-1" />
              <h2 >Role</h2>
              {/* <MdOutlineKeyboardArrowRight className="text-gray-500 text-lg" />
                  <h2 className="text-gray-500">Permissions</h2> */}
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
                  <th className="p-2 font-medium">Desciption</th>
                  <th className="p-2 font-medium">Status</th>
                  <th className="p-2 font-medium">Detail</th>
                </tr>
              </thead>
              <tbody>
                {roles.length > 0 && roles?.map((role, index) => (
                  <tr className="hover:bg-orange-200" key={index}>
                    <td className="p-2">
                      <input type="checkbox" name="" id="" />
                    </td>
                    <td className="p-2">
                      <div>{role.name}</div>
                    </td>
                    <td className="p-2">
                      <div>{role.description}</div>
                    </td>
                    <td className="p-2">
                      <div>{role.isActive ? "Hoạt động" : "Ngừng hoạt động"}</div>
                    </td>
                    <td className="p-2">
                      <div onClick={() => handleClick_detail(role._id)} className="cursor-pointer text-orange-500 border-b border-gray-200">Xem chi tiết</div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>)
} export default Role;