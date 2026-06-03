import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getBusinessByID, updateBusinessById } from "../../../../api/admins/business.api";
import { Link } from "react-router-dom";
import { FiArrowLeftCircle } from "react-icons/fi";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { message } from 'antd'
import { validateFormData } from "../../../../helpers/checkFormData";




function BusinessEdit() {
  const { id: businessId } = useParams()
  const [business, setBusiness] = useState({})
  const [formData, setFormData] = useState({})
  const [isLoading, setLoading] = useState(true);
  const [messageApi, contextHolder] = message.useMessage();
  const [slug, setSlug] = useState("")

  useEffect(() => {
    const fetchApi = async () => {
      try {
        const response = await getBusinessByID(businessId)
        if (response.status === 200) {
          setBusiness(response.data.data)
          setFormData(response.data.data)
        }
      } catch (error) {
        console.log(error.response)
      } finally {
        setLoading(false)
      }
    }
    fetchApi()
  }, [businessId])
  const handleChange_slug = (name) => {
    const toSlug = name
      .normalize("NFD")                    // tách dấu
      .replace(/[\u0300-\u036f]/g, "")    // bỏ dấu
      .replace(/đ/g, "d")                  // đ -> d
      .replace(/Đ/g, "D")                  // Đ -> D
      .toLowerCase()                       // chữ thường
      .trim()                              // xóa khoảng trắng đầu/cuối
      .replace(/[^a-z0-9\s-]/g, "")        // loại bỏ ký tự đặc biệt
      .replace(/\s+/g, "-")                // khoảng trắng -> "-"
      .replace(/-+/g, "-");                // gộp các dấu "-" liên tiếp
    setSlug(toSlug)
  }

  const handleChange_information = (e) => {
    if (e.target.name === "name") {
      handleChange_slug(e.target.value)
    }
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }
  const handleSubmit = async (e) => {
    e.preventDefault()
    const value = validateFormData({ initFormData: business, formData })
    try {
      const response = await updateBusinessById(businessId, {...value, slug})
      if (response.status === 200) {
        messageApi.open({
          type: 'success',
          content: 'Cập thành công!',
        });
        setBusiness(response.data.data)
      }
    } catch (error) {
      messageApi.open({
        type: 'error',
        content: 'Không thành công!',
      });
    }
  }
  const handleClick_cancel = () => {
    setFormData(business)
    setSlug("")
    messageApi.open({
      type: 'success',
      content: 'Huỷ thành công!',
    });

  }


  if (isLoading) return <div>Loading...</div>

  return (
    <>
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
              <Link to={`/admin/businesses/${businessId}`} className="flex items-center">
                <h2 className="">Detail</h2>
                <MdOutlineKeyboardArrowRight className="text-gray-500 text-lg" />
              </Link>
              <Link to={`/admin/businesses/edit/${businessId}`} className="flex items-center">
                <h2 className="text-gray-500">Edit</h2>
                {/* <MdOutlineKeyboardArrowRight className="text-gray-500 text-lg" /> */}
              </Link>
            </div>
          </div>
          <div className="w-fit px-4 py-2 mt-1 border-b-2 border-orange-500 ">
            Edit Account
          </div>
        </div>
      </div>
      <div className="m-4 p-4 rounded-md">
        <form onSubmit={handleSubmit}>
          <div className="flex items-stretch justify-between gap-x-4">
            <div className="w-full p-4 bg-white rounded-md">
              <div>
                <label htmlFor="businesses-edit-name" className="block my-2">Tên</label>
                <input type="text" id="businesses-edit-name" name="name" className="border border-gray-500 rounded-md my-2 w-full px-3 py-2 focus:outline-none" value={formData.name} onChange={handleChange_information} />
              </div>
              <div>
                <label htmlFor="businesses-edit-desciption" className="block my-2">Description</label>
                <input type="text" id="account-create-desciption"  name="description" className="border border-gray-500 rounded-md my-2 w-full px-3 py-2 focus:outline-none" value={formData.description} onChange={handleChange_information} />
              </div>
              <div>
                <label htmlFor="account-create-description" className="block my-2">Image</label>
                <input type="file" id="businesses-edit-image" name="image" className="border border-gray-500 rounded-md my-2 w-full px-3 py-2 focus:outline-none" onChange={handleChange_information} />

              </div>
              <div>
                <label htmlFor="businesses-edit-priority" className="block my-2">Priotiry</label>
                <input type="text" id="priority" className="border border-gray-500 rounded-md my-2 w-full px-3 py-2 focus:outline-none" name="priority" value={formData.priority} onChange={handleChange_information} />
              </div>
              <div>
                <label htmlFor="account-create-isActive" className="block my-2">Trạng thái *</label>
                <select name="isActive" id="account-create-isActive" value={formData.isActive} className="border border-gray-500 w-full px-3 py-2 rounded-md my-2 focus:outline-none" onChange={handleChange_information} >
                  <option value={true}>Hoạt động</option>
                  <option value={false}>Không hoạt động</option>
                </select>
              </div>
            </div>
            <div className="w-full p-4 bg-white rounded-md">
              <div className="w-full p-4 bg-white rounded-md">
                <div className="mb-2">
                  <h2>Xem trước *</h2>
                </div>
                <div>
                  <label htmlFor="account-create-name" className="block my-2">Slug</label>
                  <input type="text" id="account-create-name" name="slug"  value={slug !== "" ? slug : formData.slug} readOnly className="border border-gray-500 rounded-md my-2 w-full px-3 py-2 focus:outline-none" />
                </div>
                <div>
                  <label className="block my-2">Image Preview</label>
                  <div className="w-full aspect-3/2 border border-gray-500 rounded-md overflow-hidden my-4">
                    <img className="w-full h-full object-cover" src={formData.image} alt="Không có" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white p-4 rounded-md mt-4 w-fit">
            <div className="flex gap-x-4">
              <button type="submit" className="border border-gray-500 px-4 py-2 rounded-md hover:bg-orange-500 hover:text-white">Chỉnh sửa</button>
              <div className="border border-gray-500 px-4 py-2 rounded-md hover:bg-orange-500 hover:text-white" onClick={handleClick_cancel}>Huỷ</div>
            </div>
          </div>
        </form>
      </div>
    </>
  )
}
export default BusinessEdit;