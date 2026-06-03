import { useEffect, useRef, useState } from "react";
import { createAccount } from "../../../../api/admins/account.api";
import { getRoles } from "../../../../api/admins/role.api";
import { FiArrowLeftCircle } from "react-icons/fi";
import { Link } from "react-router-dom";
import { message } from 'antd';


function AccountCreate() {
  const [roles, setRoles] = useState([])
  const formRef = useRef(null)
  const [formData, setFormData] = useState({ isActive: 'true' })
  const [isLoading, setLoading] = useState(true)
  const [validSubmit, setValidSubmit] = useState(false)
  const [messageApi, contextHolder] = message.useMessage();

  useEffect(() => {
    const fetchApi = async () => {
      const response = await getRoles()
      if (response.status === 200) {
        setRoles(response.data.data)
        setLoading(false)
      }
    }
    fetchApi()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault();
    const valid = ["username", "password", "roleId", "isActive", "name", "email", "address", "phone"]
    const arrayFormData = Object.keys(formData)
    for (const key of valid) {
      if (!arrayFormData.includes(key) && key !== "isActive") {
        const input = formRef.current.querySelector(`[name="${key}"]`);
        if (input) {
          messageApi.open({
            type: 'warning',
            content: `Không bỏ trống trường ${key}`,
          });
          input.focus();
          input.classList.add("border-red-500");
        }
        return
      }
      setValidSubmit(true)
    }
    if (validSubmit) {
      try {
        const response = await createAccount(formData)
        if (response.status === 201) {
          formRef.current.reset()
          messageApi.open({
            type: 'success',
            content: 'Tạo thành công',
          });
        }
      } catch (error) {
        messageApi.open({
          type: 'error',
          content: 'Không thành công',
        });
      }
    }

  }
  const handleChange_information = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }
  const handleClick_cancel = () => {
    formRef.current.reset()
     messageApi.open({
          type: 'success',
          content: 'Huỷ thành công',
        });
  }
  if (isLoading) return <div>Loading...</div>
  return (
    <div>
      {contextHolder}
      <div className="w-full bg-white p-4 pb-0 sticky top-0 left-0 right-0 border-b border-gray-200">
        <div className="flex justify-between items-center">
          <div className="flex items-center text-sm font-medium gap-x-1">
            <Link className="flex items-center" to={"/admin/accounts"}>
              <FiArrowLeftCircle className="mr-2" />
              <h2 >Account</h2>
            </Link>
          </div>
          <div>
            <Link to={"/admin/accounts"} className="border border-gray-500 px-4 py-2 rounded-md mr-2 bg-orange-500">View All</Link>
          </div>
        </div>
        <div className="w-fit px-4 py-2 mt-1 border-b-2 border-orange-500 ">
          Create Acccount
        </div>
      </div>
      <div className="m-4 rounded-md">
        <form onSubmit={handleSubmit} ref={formRef}>
          <div className="flex items-stretch justify-between gap-x-4">
            <div className="w-full p-4 bg-white rounded-md">
              <div className="mb-2">
                <h2>Thông tin tài khoản *</h2>
              </div>
              <div>
                <label htmlFor="account-create-email" className="block my-2">User Name</label>
                <input type="text" id="account-create-username" name="username" className="border border-gray-500 rounded-md my-2 w-full px-3 py-2 focus:outline-none" placeholder="nguyenvangiau" onChange={handleChange_information} />
              </div>
              <div>
                <label htmlFor="account-create-password " className="block my-2">Password</label>
                <input type="text" id="account-create-password" name="password" className="border border-gray-500 rounded-md my-2 w-full px-3 py-2 focus:outline-none" placeholder="********" onChange={handleChange_information} />
              </div>
              <div>
                <label htmlFor="account-create-roleId" className="block my-2">Quyền</label>
                <select name="roleId" id="account-create-roleId" defaultValue={""} className="border border-gray-500 w-full px-3 py-2 rounded-md my-2 focus:outline-none" onChange={handleChange_information} >
                  <option disabled value={""} >-- Quyền --</option>
                  {
                    roles?.map((role, index) => (
                      <option key={index} value={role._id}>{role.name}</option>
                    ))
                  }
                </select>
              </div>
              <div>
                <label htmlFor="account-create-isActive" className="block my-2">Trạng thái</label>
                <select name="isActive" id="role-create-isActive" value={formData.isActive} className="border border-gray-500 w-full px-3 py-2 rounded-md my-2 focus:outline-none" onChange={handleChange_information}>
                  <option value={true}>Hoạt động</option>
                  <option value={false}>Không hoạt động</option>
                </select>
              </div>
            </div>
            <div className="w-full p-4 bg-white rounded-md">
              <div className="mb-2">
                <h2>Thông tin cá nhân *</h2>
              </div>
              <div>
                <label htmlFor="account-create-name" className="block my-2">Name</label>
                <input type="text" id="account-create-name" name="name" className="border border-gray-500 rounded-md my-2 w-full px-3 py-2 focus:outline-none" placeholder="Nguyễn Văn Giàu" onChange={handleChange_information} />
              </div>
              <div>
                <label htmlFor="account-create-email" className="block my-2">Email</label>
                <input type="text" id="account-create-email" name="email" className="border border-gray-500 rounded-md my-2 w-full px-3 py-2 focus:outline-none" placeholder="Nguyenvangiau@gmail.com" onChange={handleChange_information} />
              </div>
              <div>
                <label htmlFor="account-create-phone" className="block my-2">Phone</label>
                <input type="text" id="account-create-name" name="phone" className="border border-gray-500 rounded-md my-2 w-full px-3 py-2 focus:outline-none" placeholder="0981237417" onChange={handleChange_information} />
              </div>
              <div>
                <label htmlFor="account-create-address" className="block my-2">Address</label>
                <textarea name="address" id="account-create-address" className="border border-gray-500 rounded-md w-full p-3 py-2 my-2 focus:outline-none" onChange={handleChange_information}></textarea>
              </div>
            </div>
          </div>
          <div className="bg-white p-4 rounded-md mt-4 w-fit">
            <div className="flex gap-x-4">
              <button type="submit" className="border border-gray-500 px-4 py-2 rounded-md hover:bg-orange-500 hover:text-white">Tạo Tài Khoản</button>
              <div className="border border-gray-500 px-4 py-2 rounded-md hover:bg-orange-500 hover:text-white" onClick={handleClick_cancel}>Huỷ</div>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
export default AccountCreate;