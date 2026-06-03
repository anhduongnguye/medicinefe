import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getAccountById, updateAccountById } from "../../../../api/admins/account.api";
import { getRoles } from "../../../../api/admins/role.api";
import { validateFormData } from "../../../../helpers/checkFormData";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { FiArrowLeftCircle } from "react-icons/fi";
import { Link } from "react-router-dom";
import { message } from 'antd';


function AccountEdit() {
  const { id: accountId } = useParams()
  const [account, setAccount] = useState({})
  const [formData, setFormData] = useState({})
  const [roles, setRoles] = useState([])
  const [isLoading, setLoading] = useState(true)
  const [messageApi, contextHolder] = message.useMessage();

  useEffect(() => {
    const fetchApi = async () => {
      try {
        const accountPromise = getAccountById(accountId)
        const rolesPromise = getRoles()
        const [responseAccount, responseRoles] = await Promise.all([accountPromise, rolesPromise])
        if (responseAccount.status === 200 && responseRoles.status === 200) {
          const data = { ...responseAccount.data.data, roleId: responseAccount.data.data.roleId._id }
          setAccount(data)
          setRoles(responseRoles.data.data)
          setFormData(data)
          setLoading(false)
        }
      } catch (error) {
      }
    }
    fetchApi()
  }, [accountId])
  const handleChange_information = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }
  const handleSubmit = async (e) => {
    e.preventDefault()
    let data = validateFormData({ initFormData: account, formData })
    if (!Object.keys(data).length) {
      messageApi.open({
      type: 'warning',
      content: 'Vui lòng điền thông tin',
    });
      return;
    }
    try {
      const response = await updateAccountById(accountId, data)
      if (response.status === 200) {
        setAccount(response.data.data)
        messageApi.open({
      type: 'success',
      content: 'Cập nhật thành công!',
    });
      }
    } catch (error) {
      messageApi.open({
      type: 'error',
      content: 'Cập nhật không thành công!',
    });
    }
  }
  const handleClick_cancel = () => {
    setFormData(account)
     messageApi.open({
      type: 'success',
      content: 'Huỷ thành công!',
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
              <MdOutlineKeyboardArrowRight className="text-lg" />
            </Link>
            <Link to={`/admin/accounts/${accountId}`} className="flex items-center">
              <h2 className="">Detail</h2>
              <MdOutlineKeyboardArrowRight className="text-gray-500 text-lg" />
            </Link>
            <Link to={`/admin/accounts/edit/${accountId}`} className="flex items-center">
              <h2 className="text-gray-500">Edit</h2>
              {/* <MdOutlineKeyboardArrowRight className="text-gray-500 text-lg" /> */}
            </Link>
          </div>
        </div>
        <div className="w-fit px-4 py-2 mt-1 border-b-2 border-orange-500 ">
          Edit Account
        </div>
      </div>
      <div className="m-4 p-4 bg-white rounded-md">
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="account-create-name" className="block my-2">Tên *</label>
            <input type="text" id="account-create-name" name="name" className="border border-gray-500 rounded-md my-2 w-72 px-3 py-2 focus:outline-none" value={formData.name} onChange={handleChange_information} />
          </div>
          <div>
            <label htmlFor="account-create-name" className="block my-2">User name *</label>
            <input type="text" id="account-create-name" disabled name="name" className="border border-gray-500 rounded-md my-2 w-72 px-3 py-2 focus:outline-none" value={formData.username} />
          </div>
          <div>
            <label htmlFor="account-create-description" className="block my-2">Email</label>
            <input type="text" id="account-create-description" className="border border-gray-500 rounded-md my-2 w-72 px-3 py-2 focus:outline-none" name="email" value={formData.email} onChange={handleChange_information} />
          </div>
          <div>
            <label htmlFor="account-create-description" className="block my-2">Phone</label>
            <input type="text" id="account-create-description" className="border border-gray-500 rounded-md my-2 w-72 px-3 py-2 focus:outline-none" name="phone" value={formData.phone} onChange={handleChange_information} />
          </div>
          <div>
            <label htmlFor="account-create-description" className="block my-2">Address</label>
            <textarea name="address" id="account-create-description" className="border border-gray-500 rounded-md w-72 p-3 py-2 my-2 focus:outline-none" value={formData.address} onChange={handleChange_information}></textarea>
          </div>
          <div>
            <label htmlFor="account-create-description" className="block my-2">Password</label>
            <input type="text" id="account-create-description" className="border border-gray-500 rounded-md my-2 w-72 px-3 py-2 focus:outline-none" name="password" placeholder="********" onChange={handleChange_information} />
          </div>
          <div>
            <label htmlFor="account-create-description" className="block my-2">Quyền</label>
            <select name="roleId" id="account-create-isActive" value={formData.roleId} className="border border-gray-500 w-72 px-3 py-2 rounded-md my-2 focus:outline-none" onChange={handleChange_information} >
              {
                roles?.map((role, index) => (
                  <option key={index} value={role._id}>{role.name}</option>
                ))
              }
            </select>
          </div>
          <div>
            <label htmlFor="account-create-description" className="block my-2">Trạng thái *</label>
            <select name="isActive" id="account-create-isActive" value={formData.isActive} className="border border-gray-500 w-72 px-3 py-2 rounded-md my-2 focus:outline-none" onChange={handleChange_information} >
              <option value={true}>Hoạt động</option>
              <option value={false}>Không hoạt động</option>
            </select>
          </div>
          <div>
            <h3 className="text-md my-2">Thông bao</h3>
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
export default AccountEdit;