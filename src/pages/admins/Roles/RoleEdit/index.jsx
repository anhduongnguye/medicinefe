import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import { getRoleById, updateRoleById } from "../../../../api/admins/role.api";
import { Link } from "react-router-dom";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { FiArrowLeftCircle } from "react-icons/fi";
import { validateFormData } from "../../../../helpers/checkFormData";
import { notification } from 'antd';

function RoleEdit() {
  const { id: roleId } = useParams()
  const [role, setRole] = useState({})
  const [formData, setFormData] = useState({})
  const [isLoading, setLoading] = useState(true)
  const [nof, setNof] = useState("")
  // Thông báo
  const [api, contextHolder] = notification.useNotification();
  const openNotification = () => {
    api.open({
      message: 'Update Permissions',
      description: "Cập nhật thành công",
      duration: 2,
    });
  };
  // End Thông báo

  useEffect(() => {
    const fetchApi = async () => {
      try {
        const response = await getRoleById(roleId)
        if (response.status === 200) {
          setRole(response.data.data)
          setFormData(response.data.data)
          setLoading(false)
        }
      } catch (error) {
      }
    }
    fetchApi()
  }, [])
  const handleClick_cancel = () => {
    setFormData(role)
  }
  const handelChange_formData = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }
  const handleSubmit = async (e) => {
    e.preventDefault()
    let data = validateFormData({ initFormData: role, formData })
    if (Object.keys(data).length == 0) {
      setNof("Không có thông tin gì thay đổi!")
      return
    } else {
      try {
        const response = await updateRoleById(roleId, data)
        if (response.status === 200) {
          setRole(response.data.data)
          api.open({
            message: 'Update Role!',
            description: "Cập nhật thành công.",
            duration: 2,
          });
        }
      } catch (error) {
        api.open({
          message: 'Update Permissions!',
          description: "Cập nhật không thành công.",
          duration: 2,
        });
      }
    }
  }
  if (isLoading) return <div>Loading...</div>
  return (
    <div>
      {contextHolder}
      <div className="w-full bg-white p-4 pb-0 sticky top-0 left-0 right-0 border-b border-gray-200">
        <div className="flex justify-between items-center">
          <div className="flex items-center text-sm font-medium gap-x-1">
            <Link className="flex items-center" to={"/admin/roles"}>
              <FiArrowLeftCircle className="mr-2" />
              <h2 >Role</h2>
              <MdOutlineKeyboardArrowRight className="text-lg" />
            </Link>
            <Link to={`/admin/roles/${roleId}`} className="flex items-center">
              <h2 className="">Detail</h2>
              <MdOutlineKeyboardArrowRight className="text-gray-500 text-lg" />
            </Link>
            <Link to={`/admin/roles/edit/${roleId}`} className="flex items-center">
              <h2 className="text-gray-500">Edit</h2>
              {/* <MdOutlineKeyboardArrowRight className="text-gray-500 text-lg" /> */}
            </Link>
          </div>
        </div>
        <div className="w-fit px-4 py-2 mt-1 border-b-2 border-orange-500 ">
          Edit Role
        </div>
      </div>
      <div className="bg-white border border-gray-200 w-full mt-4 p-4 rounded-md m-4">
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="role-create-name" className="block my-2">Tên *</label>
            <input type="text" id="role-create-name" name="name" className="border border-gray-500 rounded-md my-2 w-72 px-3 py-2 focus:outline-none" value={formData.name} onChange={handelChange_formData} />
          </div>
          <div>
            <label htmlFor="role-create-description" className="block my-2">Mô tả</label>
            <input type="text" id="role-create-description" className="border border-gray-500 rounded-md my-2 w-72 px-3 py-2 focus:outline-none" name="description" value={formData.description} onChange={handelChange_formData} />
          </div>
          <div>
            <label htmlFor="role-create-description" className="block my-2">Trạng thái *</label>
            <select name="isActive" id="role-create-isActive" value={formData.isActive} className="border border-gray-500 w-72 px-3 py-2 rounded-md my-2 focus:outline-none" onChange={handelChange_formData} >
              <option value={true}>Hoạt động</option>
              <option value={false}>Không hoạt động</option>
            </select>
          </div>
          <div>
            <h3 className="text-md my-2">{nof}</h3>
          </div>
          <div className="flex gap-x-4">
            <div onClick={handleClick_cancel} className="px-4 py-2 border border-gray-500 mt-3 cursor-pointer rounded-md hover:bg-orange-500">Huỷ</div>
            <button type="submit" className="px-4 py-2 border border-gray-500 mt-3 cursor-pointer rounded-md hover:bg-orange-500">Chỉnh sửa</button>
          </div>
        </form>
      </div>
    </div>
  )
}
export default RoleEdit;