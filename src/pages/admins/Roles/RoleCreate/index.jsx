import { useRef, useState } from "react";
import { createRole } from "../../../../api/admins/role.api";
import { validateFormData } from "../../../../helpers/checkFormData";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { FiArrowLeftCircle } from "react-icons/fi";

import { notification } from 'antd';

function RoleCreate() {
  const formRef = useRef(null)
  const initFormData = { name: "", description: "", isActive: true }
  const [formData, setFormData] = useState(initFormData)
  const [notif, setNotification] = useState("")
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
  const handleSubmit = async (e) => {
    e.preventDefault()
    const data = validateFormData({ initFormData, formData })
    if (data == {} || data?.name == "") {
      setNotification("Vui lòng nhập tên!")
      setInterval(() => {
        setNotification("")
      }, 1000);
      return
    }
    try {
      e.preventDefault()
      const response = await createRole(data)
      if (response.status === 201) {
        setFormData(initFormData)
        api.open({
          message: 'Create Roles',
          description: "Tạo thành công!",
          duration: 2,
        });

      }
    } catch (error) {
      console.log(error.response)
      setNotification("Lỗi vui lòng thử lại sau!")
      api.open({
        message: 'Create Roles',
        description: "Tạo thất bại!",
        duration: 2,
      });
    }
  }
  const handelChange_formData = (e) => {
    const name = e.target.name
    const value = e.target.value
    setFormData(prev => ({ ...prev, [name]: value }))
  }
  return (
    <div>
      {contextHolder}
      <div className="w-full bg-white p-4 pb-0">
        <div className="flex justify-between items-center">
          <div className="flex items-center text-sm font-medium gap-x-1">
            <FiArrowLeftCircle className="mr-1" />
            <h2 >Role</h2>
            <MdOutlineKeyboardArrowRight className="text-gray-500 text-lg" />
            <h2 className="text-gray-500">Create</h2>
          </div>
          <div className="px-5 py-1 bg-orange-500 w-fit rounded-md">
            <h2 className="text-black">View All</h2>
          </div>
        </div>
        <div className="w-fit px-4 py-2 border-b-2 border-orange-500 ">
          Add Role
        </div>
      </div>
      <div className="bg-white border border-gray-200 w-full mt-4 p-4 rounded-md m-4">
        <form ref={formRef} onSubmit={handleSubmit}>
          <div>
            <label htmlFor="role-create-name" className="block my-2">Tên *</label>
            <input type="text" id="role-create-name" name="name" className="border border-gray-500 rounded-md my-2 w-72 px-3 py-2 focus:outline-none" placeholder="Quản trị viên" value={formData.name} onChange={handelChange_formData} />
          </div>
          <div>
            <label htmlFor="role-create-description" className="block my-2">Mô tả</label>
            <input type="text" id="role-create-description" className="border border-gray-500 rounded-md my-2 w-72 px-3 py-2 focus:outline-none" name="description" placeholder="Quyền cao nhất" value={formData.description} onChange={handelChange_formData} />
          </div>
          <div>
            <label htmlFor="role-create-description" className="block my-2">Trạng thái *</label>
            <select name="isActive" id="role-create-isActive" value={formData.isActive} className="border border-gray-500 w-72 px-3 py-2 rounded-md my-2 focus:outline-none" onChange={handelChange_formData}>
              <option value={true}>Hoạt động</option>
              <option value={false}>Không hoạt động</option>
            </select>
          </div>
          <div>
            <h3 className="text-md my-2">{notif}</h3>
          </div>
          <div>
            <button type="submit" className="px-4 py-2 border border-gray-500 mt-3 cursor-pointer rounded-md hover:bg-orange-500">Thêm mới</button>
          </div>
        </form>
      </div>
    </div>
  )
}
export default RoleCreate;








