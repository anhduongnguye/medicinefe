import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { deleteBusinessById, getBusinessByID } from "../../../../api/admins/business.api";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { FiArrowLeftCircle } from "react-icons/fi";
import { Link } from "react-router-dom";
import { CiEdit } from "react-icons/ci";
import { IoTrashBinOutline } from "react-icons/io5";
import { message } from 'antd'


function BusinessDetail() {
  const { id: businessId } = useParams()
  const [business, setBusiness] = useState({})
  const [isLoading, setLoading] = useState(true)
  const [messageApi, contextHolder] = message.useMessage();
  const navigate = useNavigate()

  useEffect(() => {
    const fetchApi = async () => {
      try {
        const response = await getBusinessByID(businessId)
        if (response.status === 200) {
          setBusiness(response.data.data)
        }
      } catch (error) {
        console.log(error.response)
      } finally {
        setLoading(false)
      }
    }
    fetchApi()
  }, [businessId])
  const handleClick_delete = async () => {
    try {
      const response = await deleteBusinessById(businessId)
      if (response.status === 200) {
        navigate("/admin/businesses")
      }
    } catch (error) {
      messageApi.open({
        type: 'error',
        content: 'Không thành công!',
      });
    }
  }
  if (isLoading) return <div>Loading business detail</div>
  return (
    <>
      <div>
        {contextHolder}
        <div className="w-full bg-white p-4 pb-0 sticky top-0 left-0 right-0 border-b border-gray-200">
          <div className="flex justify-between items-center">
            <div className="flex items-center text-sm font-medium gap-x-1">
              <Link className="flex items-center" to={"/admin/accounts"}>
                <FiArrowLeftCircle className="mr-2" />
                <h2 >Business</h2>
                <MdOutlineKeyboardArrowRight className="text-gray-500 text-lg" />
              </Link>
              <Link to={`/admin/accounts/${businessId}`}><h2 className="text-gray-500">Detail</h2></Link>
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
                  <th className="p-2 font-medium">Image</th>
                  <th className="p-2 font-medium">Name</th>
                  <th className="p-2 font-medium">Description</th>
                  <th className="p-2 font-medium">Priority</th>
                  <th className="p-2 font-medium">Slug</th>
                  <th className="p-2 font-medium">Trạng thái</th>
                  <th className="p-2 font-medium">Chỉnh sửa</th>
                  <td className="p-2 font-medium">Xoá</td>
                </tr>
              </thead>
              <tbody>
                <tr className="hover:bg-orange-200">
                  <td className="p-2">
                    <input type="checkbox" name="" id="" />
                  </td>
                  <td className="p-2">
                    <div className="w-9 h-9 aspect-square rounded-full overflow-hidden">
                      <img className="w-full h-full object-cover" src="data:image/jpeg;base64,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" alt="" />
                    </div>
                  </td>
                  <td className="p-2">
                    <div>{business.name}</div>
                  </td>
                  <td className="p-2">
                    <div>{business.description}</div>
                  </td>
                  <td className="p-2">
                    <div>{business.priority}</div>
                  </td>
                  <td className="p-2">
                    <div>{business.slug}</div>
                  </td>
                  <td className="p-2">
                    <div>{business.isActive ? "Hoạt động" : "Ngừng hoạt động"}</div>
                  </td>
                  <td className="p-2">
                    <Link to={`/admin/businesses/edit/${businessId}`}><CiEdit size={24} /></Link>
                  </td>
                  <td>
                    <div onClick={handleClick_delete} className="cursor-pointer text-red-500 text-center"><IoTrashBinOutline size={22} /></div>
                  </td>
                </tr>
                <tr>
                  <td colSpan={Object.keys(business).length + 2} className="p-4 border-t"></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  )
}
export default BusinessDetail;