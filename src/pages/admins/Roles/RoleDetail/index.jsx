import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { deleteRoleById, getRoleById } from "../../../../api/admins/role.api";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { FiArrowLeftCircle } from "react-icons/fi";
import { Link } from "react-router-dom";
import { notification } from 'antd';
import { IoTrashBinOutline } from "react-icons/io5";
import { CiEdit } from "react-icons/ci";


function RoleDetail() {
  const { id: roleId } = useParams()
  const [role, setRole] = useState({})
  const [isLoading, setLoading] = useState(true)
  const navigate = useNavigate()
  // Thông báo
  const [api, contextHolder] = notification.useNotification();
  // End Thông báo

  useEffect(() => {
    const fetchApi = async () => {
      try {
        const response = await getRoleById(roleId)
        if (response.status === 200) {
          setRole(response.data.data)
          setLoading(false)
        }
      } catch (error) {
      } 
    }
    fetchApi()
  }, [])
  const handleClick_delete = async () => {
    try {
      const response = await deleteRoleById(roleId)
      if (response.status === 200) {
        api.open({
          message: 'Delete Role',
          description: "Xoá thành công!",
          duration: 2,
        });
        navigate("/admin/roles")
      }
    } catch (error) {
      api.open({
        message: 'Delete Role',
        description: "Xoá không thành công!",
        duration: 2,
      });
    }
  }
  if (isLoading) return <div>Lodaing role detail</div>
  return (
    <div>
      {contextHolder}
      <div className="w-full bg-white p-4 pb-0 sticky top-0 left-0 right-0 border-b border-gray-200">
        <div className="flex justify-between items-center">
          <div className="flex items-center text-sm font-medium gap-x-1">
            <Link className="flex items-center" to={"/admin/roles"}>
              <FiArrowLeftCircle className="mr-2" />
              <h2 >Role</h2>
              <MdOutlineKeyboardArrowRight className="text-gray-500 text-lg" />
            </Link>
            <Link to={`/admin/roles/${roleId}`}><h2 className="text-gray-500">Detail</h2></Link>
          </div>
        </div>
        <div className="w-fit px-4 py-2 mt-1 border-b-2 border-orange-500 ">
          Detail Role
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
                <th className="p-2 font-medium">Chỉnh sửa</th>
                <td className="p-2 font-medium">Xoá</td>
                <td className="p-2 font-medium">thu</td>
              </tr>
            </thead>
            <tbody>
              <tr className="hover:bg-orange-200">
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
                  <Link to={`/admin/roles/edit/${roleId}`}><CiEdit size={24}/></Link>
                </td>
                <td>
                  <div onClick={handleClick_delete} className="cursor-pointer text-red-500"><IoTrashBinOutline size={22} /></div>
                </td>
                <td>
                  {role.giau ? "chua" : "có"}
                </td>
              </tr>
              <tr>
                <td colSpan={7} className="p-4 border-t"></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
export default RoleDetail;