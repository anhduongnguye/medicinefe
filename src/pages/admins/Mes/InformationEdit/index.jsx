import { useEffect, useState } from "react";
import { FiArrowLeftCircle } from "react-icons/fi";
import { Link } from "react-router-dom";
import { getInformation, updateInformation } from "../../../../api/admins/me.api";
import { validateFormData } from "../../../../helpers/checkFormData";
import { message } from 'antd';


function InformationEdit() {
  const [formData, setFormData] = useState({ isActive: 'true' })
  const [account, setAccount] = useState(true)
  const [isLoading, setLoading] = useState(true)
  const [messageApi, contextHolder] = message.useMessage();
  useEffect(() => {
    const fetchApi = async () => {
      try {
        const response = await getInformation()
        if (response.status === 200) {
          setAccount(response.data.data)
          setFormData(response.data.data)
          setLoading(false)
        }
      } catch (error) {
      }
    }
    fetchApi()
  }, [])

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = validateFormData({ initFormData: account, formData })
    if (!Object.keys(data).length) {
       messageApi.open({
          type: 'warning',
          content: 'Vui lòng điền thông tin!',
        });
      return
    }
    try {
      const response = await updateInformation(data)
      if (response.status === 200) {
        setAccount(response.data.data)
        messageApi.open({
          type: 'success',
          content: 'Cập nhật thành công',
        });

      }
    } catch (error) {
      messageApi.open({
        type: 'error',
        content: 'Cập nhật không thành công!',
      });
    }
  }
  const handleChange_information = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }
   const handleClick_cancel = (e) => {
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
            <Link className="flex items-center" to={"/admin/mes/edit"}>
              <FiArrowLeftCircle className="mr-2" />
              <h2 >Change Information</h2>
            </Link>
          </div>
          <div>
            <Link to={"/admin/mes/information"} className="px-4 py-2 rounded-md mr-2 bg-orange-500">View All</Link>
          </div>
        </div>
        <div className="w-fit px-4 py-2 mt-1 border-b-2 border-orange-500 ">
          Change information
        </div>
      </div>
      <div className="m-4 rounded-md">
        <form onSubmit={handleSubmit}>
          <div className="flex items-stretch justify-between gap-x-4">
            <div className="w-full p-4 bg-white rounded-md">
              <div className="mb-2">
                <h2>Thông tin cá nhân</h2>
              </div>
              <div>
                <label htmlFor="information-edit-name" className="block my-2">Name</label>
                <input type="text" id="information-edit-name" name="name" value={formData.name} className="border border-gray-500 rounded-md my-2 w-96 px-3 py-2 focus:outline-none" placeholder="Nguyễn Văn Giàu" onChange={handleChange_information} />
              </div>
              <div>
                <label htmlFor="nformation-edit-email" className="block my-2">Email</label>
                <input type="text" id="nformation-edit-email" name="email" value={formData.email} className="border border-gray-500 rounded-md my-2 w-96 px-3 py-2 focus:outline-none" placeholder="Nguyễn Văn Giàu" onChange={handleChange_information} />
              </div>
              <div>
                <label htmlFor="information-edit-phone" className="block my-2">Phone</label>
                <input type="text" id="information-edit-phone" name="phone" value={formData.phone} className="border border-gray-500 rounded-md my-2 w-96 px-3 py-2 focus:outline-none" placeholder="0981237417" onChange={handleChange_information} />
              </div>
              <div>
                <label htmlFor="information-edit-address" className="block my-2">Address</label>
                <textarea name="address" id="information-edit-address" value={formData.address} className="border border-gray-500 rounded-md w-96 p-3 py-2 my-2 focus:outline-none max-h-40 min-h-20" onChange={handleChange_information}></textarea>
              </div>

            </div>
          </div>
          <div className="bg-white p-4 rounded-md mt-4 w-fit">
            <div className="flex gap-x-4">
              <button type="submit" className="border border-gray-500 px-4 py-2 rounded-md hover:bg-orange-500 hover:text-white">Cập nhật</button>
              <div className="border border-gray-500 px-4 py-2 rounded-md hover:bg-orange-500 hover:text-white" onClick={handleClick_cancel}>Huỷ</div>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
export default InformationEdit