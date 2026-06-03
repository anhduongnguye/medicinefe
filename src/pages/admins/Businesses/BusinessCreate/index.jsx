import { useRef, useState } from "react";
import { createBusiness } from "../../../../api/admins/business.api";
import { FiArrowLeftCircle } from "react-icons/fi";
import { Link } from "react-router-dom";
import { message } from 'antd';

function BusinessCreate() {
  const formRef = useRef(null)
  const [messageApi, contextHolder] = message.useMessage();
  const [formData, setFormData] = useState({})
  const [slug, setSlug] = useState("")

  const checkValidFormData = () => {
    const valid = ["name", "description", "priority", "isActive"]
    const arrayFormData = Object.keys(formData)
    for (const key of valid) {
      if (!arrayFormData.includes(key) || formData[key] === "") {
        const input = formRef.current.querySelector(`[name="${key}"]`);
        if (input) {
          messageApi.open({
            type: 'warning',
            content: `Dữ liệu trống!`,
          });
          input.focus();
          input.classList.add("border-red-500");
        }
        return false;
      }
    }
    return true
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validSubmit = checkValidFormData();
    if (validSubmit) {
      try {
        const response = await createBusiness({ ...formData, slug })
        if (response.status === 201) {
          formRef.current.reset()
          messageApi.open({
            type: 'success',
            content: 'Tạo thành công!',
          });
          console.log(formData)
        }
      } catch (error) {
        console.log(error.response)
        messageApi.open({
          type: 'error',
          content: 'Tạo không thành công!',
        });
      }
    }

  }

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
  const handleClick_cancel = () => {
    formRef.current.reset()
    setSlug("")
    setFormData({})
    messageApi.open({
      type: 'success',
      content: 'Huỷ thành công',
    });
  }
  return (
    <div>
      {contextHolder}
      <div className="w-full bg-white p-4 pb-0 sticky top-0 left-0 right-0 border-b border-gray-200">
        <div className="flex justify-between items-center">
          <div className="flex items-center text-sm font-medium gap-x-1">
            <Link className="flex items-center" to={"/admin/businesses"}>
              <FiArrowLeftCircle className="mr-2" />
              <h2 >Business</h2>
            </Link>
          </div>
          <div>
            <Link to={"/admin/accounts"} className="border border-gray-500 px-4 py-2 rounded-md mr-2 bg-orange-500">View All</Link>
          </div>
        </div>
        <div className="w-fit px-4 py-2 mt-1 border-b-2 border-orange-500 ">
          Create Business
        </div>
      </div>
      <div className="m-4 rounded-md">
        <form onSubmit={handleSubmit} ref={formRef}>
          <div className="flex items-stretch justify-between gap-x-4">
            <div className="w-full p-4 bg-white rounded-md">
              <div className="mb-2">
                <h2>Thông tin chung *</h2>
              </div>
              <div>
                <label htmlFor="businesses-create-name" className="block my-2">Name</label>
                <input type="text" id="businesses-create-name" name="name" className="border border-gray-500 rounded-md my-2 w-full px-3 py-2 focus:outline-none" placeholder="Nông dân" onChange={handleChange_information} />
              </div>
              <div>
                <label htmlFor="businesses-create-description" className="block my-2">Description</label>
                <input type="text" id="businesses-create-description" name="description" className="border border-gray-500 rounded-md my-2 w-full px-3 py-2 focus:outline-none" placeholder="Công việc của dòng họ" onChange={handleChange_information} />
              </div>
              <div>
                <label htmlFor="businesses-create-image" className="block my-2">Image</label>
                <input type="file" id="businesses-create-image" name="image" className="border border-gray-500 rounded-md my-2 w-full px-3 py-2 focus:outline-none" placeholder="********" onChange={handleChange_information} />
              </div>
              <div>
                <label htmlFor="businesses-create-priority" className="block my-2">Priority (Từ bé đến lớn)</label>
                <input type="number" id="businesses-create-priority" name="priority" min={0} max={999} className="border border-gray-500 rounded-md my-2 w-full px-3 py-2 focus:outline-none" onChange={handleChange_information} />
              </div>
              <div>
                <label htmlFor="account-create-isActive" className="block my-2">Trạng thái</label>
                <select name="isActive" id="role-create-isActive" value={formData.isActive || ""} className="border border-gray-500 w-full px-3 py-2 rounded-md my-2 focus:outline-none" onChange={handleChange_information}>
                  <option value="" disabled>-- Trạng thái --</option>
                  <option value={true}>Hoạt động</option>
                  <option value={false}>Không hoạt động</option>
                </select>
              </div>
            </div>
            <div className="w-full p-4 bg-white rounded-md">
              <div className="mb-2">
                <h2>Xem trước *</h2>
              </div>
              <div>
                <label htmlFor="account-create-name" className="block my-2">Slug</label>
                <input type="text" id="account-create-name" name="slug" value={slug} readOnly className="border border-gray-500 rounded-md my-2 w-full px-3 py-2 focus:outline-none" />
              </div>
              <div>
                <label className="block my-2">Image Preview</label>
                <div className="w-full aspect-3/2 border border-gray-500 rounded-md overflow-hidden my-4">
                  <img className="w-full h-full object-cover" src="https://cdn.tienphong.vn/images/a6bf4f60924201126af6849ca45a3980046a8758cba716a1143fc44bc23193d2970aa567c646b136bd20f168901a30bce0f92d3e730a344f4878e1ac378d01b5/tp-a22-4799.jpg" alt="business" />
                </div>
              </div>
            </div>
          </div>
          <div className="bg-white p-4 rounded-md mt-4 w-fit">
            <div className="flex gap-x-4">
              <button type="submit" className="border border-gray-500 px-4 py-2 rounded-md hover:bg-orange-500 hover:text-white">Tạo Business</button>
              <div className="border border-gray-500 px-4 py-2 rounded-md hover:bg-orange-500 hover:text-white" onClick={handleClick_cancel}>Huỷ</div>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}
export default BusinessCreate;