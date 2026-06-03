import { useEffect, useRef, useState } from "react";
import { getRoles } from "../../../api/admins/role.api";
import { updatePermissions } from "../../../api/admins/permission";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { FiArrowLeftCircle } from "react-icons/fi";
import { message } from 'antd';




function Permission() {
  const [roles, setRoles] = useState([])
  const [checkAlls, setCheckAlls] = useState({})
  const formRef = useRef(null)
  const [isLoading, setLoading] = useState(true)

  const [messageApi, contextHolder] = message.useMessage();
  useEffect(() => {
    const fetchApi = async () => {
      try {
        const response = await getRoles()
        if (response.status === 200) {
          const data = response.data.data
          setRoles(data)
          console.log(data)
          setLoading(false)
        }
      } catch (error) {
      }
    }
    fetchApi()
  }, [])

  useEffect(() => {
    if (formRef.current === null) return;
    const inputs = formRef.current?.querySelectorAll('input[type="checkbox"]:not([value="all"])');
    let tmp = {}
    inputs.forEach(input => {
      const roleId = input.getAttribute(["name"])
      if (!input.checked) {
        tmp[roleId] = false
      } else if (!(roleId in tmp)) {
        tmp[roleId] = true
      }
    });
    setCheckAlls(tmp)
  }, [roles])

  const handleSubmit = async (e) => {
    e.preventDefault()
    var adminPermissions = {}
    for (let input of e.target) {
      if (input.type === "checkbox" && input.value !== "all" && input.checked) {
        if (!(input.name in adminPermissions)) {
          adminPermissions[input.name] = [`${input.value}`]
        } else adminPermissions[input.name].push(input.value)
      } else if (input.type === "checkbox" && input.value !== "all" && !(input.name in adminPermissions)) {
        adminPermissions[input.name] = []
      }
    }
    try {
      const response = await updatePermissions(adminPermissions)
      if (response.status === 200) {
        messageApi.open({
            type: 'success',
            content: `Cập nhật thành công!`,
          });
      }
    } catch (error) {
      messageApi.open({
            type: 'error',
            content: `Cập nhất thất bại!`,
          });
    }
  }
  const handleChange_ChexboxAll = (e) => {
    const roleId = e.target.name;
    const checked = e.target.checked;
    setCheckAlls((prev) => ({
      ...prev,
      [roleId]: checked,
    }));
    const inputs = formRef.current?.querySelectorAll(`input[type="checkbox"][name="${roleId}"]:not([value="all"])`);
    inputs.forEach(input => {
      input.checked = checked;
    })
  }
  const handleChangeSinger = (e) => {
    const roleId = e.target.name
    const inputs = formRef.current?.querySelectorAll(`input[type="checkbox"][name="${roleId}"]:not([value="all"])`);
    const isAllChecked = Array.from(inputs).every(input => input.checked);
    setCheckAlls((prev) => ({
      ...prev,
      [roleId]: isAllChecked,
    }));
  }
  if (isLoading) return <div>Loading...</div>

  return (
    <div>
      {contextHolder}
      <div className="w-full bg-white p-4 pb-0 sticky top-0 left-0 right-0 border-b border-gray-200">
        <div className="flex justify-between items-center">
          <div className="flex items-center text-sm font-medium gap-x-1">
            <FiArrowLeftCircle className="mr-1" />
            <h2 >Role</h2>
            <MdOutlineKeyboardArrowRight className="text-gray-500 text-lg" />
            <h2 className="text-gray-500">Permissions</h2>
          </div>
          <div className="px-5 py-1 bg-orange-400 w-fit rounded-md cursor-pointer hover:bg-orange-500">
            <button className="text-black" form="form-permissions">Update</button>
          </div>
        </div>
        <div className="w-fit px-4 py-2 border-b-2 border-orange-500 ">
          Update Permissions
        </div>
      </div>
      <div className="p-4">
        {roles.length > 0 && checkAlls && (
          <form onSubmit={handleSubmit} ref={formRef} id="form-permissions">
            <div className="p-2 bg-white rounded-md">
              <table className="w-full border-collapse bg-white">
                <thead className=" bg-gray-200">
                  <tr>
                    <th className="p-2"></th>
                    {roles.map((role, index) => (
                      <th key={index} className="p-2 font-medium">{role.name}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr className="hover:bg-orange-200">
                    <td className="p-2">Chọn tất cả</td>
                    {roles.map((role, index) => (
                      <td key={index} className="p-2 text-center">
                        <input type="checkbox" name={role._id} checked={!!checkAlls[role._id]} value={"all"} onChange={(e) => handleChange_ChexboxAll(e)} />
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4" colSpan={roles.length + 1}></td>
                  </tr>
                  {/* // phần tài khoản */}
                  <tr>
                    <td colSpan={roles.length + 1} className="p-2 bg-gray-200">Tài khoản</td>
                  </tr>
                  <tr className="hover:bg-orange-200">
                    <td className="p-2">Xem</td>
                    {roles.map((role, index) => (
                      <td key={index} className="p-2 text-center">
                        <input type="checkbox" name={role._id} value={"accounts_view"} defaultChecked={role.permissions.includes("accounts_view") ? true : false} onChange={handleChangeSinger} />
                      </td>
                    ))}
                  </tr>
                  <tr className="hover:bg-orange-200">
                    <td className="p-2">Thêm mới</td>
                    {roles.map((role, index) => (
                      <td key={index} className="p-2 text-center">
                        <input type="checkbox" name={role._id} value={"accounts_create"} defaultChecked={role.permissions.includes("accounts_create") ? true : false} onChange={handleChangeSinger} />
                      </td>
                    ))}
                  </tr>
                  <tr className="hover:bg-orange-200">
                    <td className="p-2">Chỉnh sửa</td>
                    {roles.map((role, index) => (
                      <td key={index} className="p-2 text-center">
                        <input type="checkbox" name={role._id} value={"accounts_edit"} defaultChecked={role.permissions.includes("accounts_edit") ? true : false} onChange={handleChangeSinger} />
                      </td>
                    ))}
                  </tr>
                  <tr className="hover:bg-orange-200">
                    <td className="p-2">Xoá</td>
                    {roles.map((role, index) => (
                      <td key={index} className="p-2 text-center">
                        <input type="checkbox" name={role._id} value={"accounts_delete"} defaultChecked={role.permissions.includes("accounts_delete") ? true : false} onChange={handleChangeSinger} />
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4" colSpan={roles.length + 1}></td>
                  </tr>
                  {/* // End Phần Tài khoản */}

                  {/* // Phần sản phẩm */}
                  <tr>
                    <td colSpan={roles.length + 1} className="p-2 bg-gray-200">Sản phẩm</td>
                  </tr>
                  <tr className="hover:bg-orange-200">
                    <td className="p-2">Xem</td>
                    {roles.map((role, index) => (
                      <td key={index} className="p-2 text-center">
                        <input type="checkbox" name={role._id} value={"products_view"} defaultChecked={role.permissions.includes("products_view") ? true : false} onChange={handleChangeSinger} />
                      </td>
                    ))}
                  </tr>
                  <tr className="hover:bg-orange-200">
                    <td className="p-2">Thêm mới</td>
                    {roles.map((role, index) => (
                      <td key={index} className="p-2 text-center">
                        <input type="checkbox" name={role._id} value={"products_create"} defaultChecked={role.permissions.includes("products_create") ? true : false} onChange={handleChangeSinger} />
                      </td>
                    ))}
                  </tr>
                  <tr className="hover:bg-orange-200">
                    <td className="p-2">Chỉnh sửa</td>
                    {roles.map((role, index) => (
                      <td key={index} className="p-2 text-center">
                        <input type="checkbox" name={role._id} value={"products_edit"} defaultChecked={role.permissions.includes("products_edit") ? true : false} onChange={handleChangeSinger} />
                      </td>
                    ))}
                  </tr>
                  <tr className="hover:bg-orange-200">
                    <td className="p-2">Xoá</td>
                    {roles.map((role, index) => (
                      <td key={index} className="p-2 text-center">
                        <input type="checkbox" name={role._id} value={"products_delete"} defaultChecked={role.permissions.includes("products_delete") ? true : false} onChange={handleChangeSinger} />
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4" colSpan={roles.length + 1}></td>
                  </tr>
                  {/* // End Phần sản phẩm */}

                   {/* // Phần sản phẩm */}
                  <tr>
                    <td colSpan={roles.length + 1} className="p-2 bg-gray-200">Danh mục sản phẩm</td>
                  </tr>
                  <tr className="hover:bg-orange-200">
                    <td className="p-2">Xem</td>
                    {roles.map((role, index) => (
                      <td key={index} className="p-2 text-center">
                        <input type="checkbox" name={role._id} value={"categories_view"} defaultChecked={role.permissions.includes("categories_view") ? true : false} onChange={handleChangeSinger} />
                      </td>
                    ))}
                  </tr>
                  <tr className="hover:bg-orange-200">
                    <td className="p-2">Thêm mới</td>
                    {roles.map((role, index) => (
                      <td key={index} className="p-2 text-center">
                        <input type="checkbox" name={role._id} value={"categories_create"} defaultChecked={role.permissions.includes("categories_create") ? true : false} onChange={handleChangeSinger} />
                      </td>
                    ))}
                  </tr>
                  <tr className="hover:bg-orange-200">
                    <td className="p-2">Chỉnh sửa</td>
                    {roles.map((role, index) => (
                      <td key={index} className="p-2 text-center">
                        <input type="checkbox" name={role._id} value={"categories_edit"} defaultChecked={role.permissions.includes("categories_edit") ? true : false} onChange={handleChangeSinger} />
                      </td>
                    ))}
                  </tr>
                  <tr className="hover:bg-orange-200">
                    <td className="p-2">Xoá</td>
                    {roles.map((role, index) => (
                      <td key={index} className="p-2 text-center">
                        <input type="checkbox" name={role._id} value={"categories_delete"} defaultChecked={role.permissions.includes("categories_delete") ? true : false} onChange={handleChangeSinger} />
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4" colSpan={roles.length + 1}></td>
                  </tr>
                  {/* // End Phần sản phẩm */}


                  {/* // Role */}
                  <tr>
                    <td colSpan={roles.length + 1} className="p-2 bg-gray-200">Role</td>
                  </tr>
                  <tr className="hover:bg-orange-200">
                    <td className="p-2">Xem</td>
                    {roles.map((role, index) => (
                      <td key={index} className="p-2 text-center">
                        <input type="checkbox" name={role._id} value={"roles_view"} defaultChecked={role.permissions.includes("roles_view") ? true : false} onChange={handleChangeSinger} />
                      </td>
                    ))}
                  </tr>
                  <tr className="hover:bg-orange-200">
                    <td className="p-2">Thêm mới</td>
                    {roles.map((role, index) => (
                      <td key={index} className="p-2 text-center">
                        <input type="checkbox" name={role._id} value={"roles_create"} defaultChecked={role.permissions.includes("roles_create") ? true : false} onChange={handleChangeSinger} />
                      </td>
                    ))}
                  </tr>
                  <tr className="hover:bg-orange-200">
                    <td className="p-2">Chỉnh sửa</td>
                    {roles.map((role, index) => (
                      <td key={index} className="p-2 text-center">
                        <input type="checkbox" name={role._id} value={"roles_edit"} defaultChecked={role.permissions.includes("roles_edit") ? true : false} onChange={handleChangeSinger} />
                      </td>
                    ))}
                  </tr>
                  <tr className="hover:bg-orange-200">
                    <td className="p-2">Xoá</td>
                    {roles.map((role, index) => (
                      <td key={index} className="p-2 text-center">
                        <input type="checkbox" name={role._id} value={"roles_delete"} defaultChecked={role.permissions.includes("roles_delete") ? true : false} onChange={handleChangeSinger} />
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <td className="p-4" colSpan={roles.length + 1}></td>
                  </tr>
                  {/* // End Phần roles */}               
                </tbody>
              </table>
            </div>

          </form>
        )}
      </div>
    </div>
  )
}
export default Permission;

