import { useNavigate, useParams } from "react-router"
import { useEffect, useState } from "react";
import { deleteAccountById, getAccountById } from "../../../../api/admins/account.api"
import { MdOutlineKeyboardArrowRight } from "react-icons/md";
import { FiArrowLeftCircle } from "react-icons/fi";
import { Link } from "react-router-dom";
import { notification } from 'antd';
import { IoTrashBinOutline } from "react-icons/io5";
import { CiEdit } from "react-icons/ci";



function AccountDetail() {
  const { id: accountId } = useParams()
  const [account, setAccount] = useState({})
  const [isLoading, setLoading] = useState(true)
  const navigate = useNavigate()
   // Thông báo
  const [api, contextHolder] = notification.useNotification();
  // End Thông báo

  useEffect(() => {
    const fetchApi = async () => {
      try {
        const response = await getAccountById(accountId)
        if (response.status === 200) {
          setAccount(response.data.data)
          setLoading(false)
        }
      } catch (error) {
      }
    }
    fetchApi()
  }, [accountId])

  const handleClick_edit = () => {
    navigate(`/admin/accounts/edit/${account._id}`)
  }

  const handleClick_delete = async () => {
    try {
      const response = await deleteAccountById(accountId)
      if (response.status === 200) {
        navigate("/admin/accounts")
      }
    } catch (error) {
       api.open({
        message: 'Delete Account',
        description: "Xoá không thành công!",
        duration: 2,
      });
    }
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
                <MdOutlineKeyboardArrowRight className="text-gray-500 text-lg" />
              </Link>
              <Link to={`/admin/accounts/${accountId}`}><h2 className="text-gray-500">Detail</h2></Link>
            </div>
          </div>
          <div className="w-fit px-4 py-2 mt-1 border-b-2 border-orange-500 ">
            Detail account
          </div>
        </div>
        <div className="p-4">
          <div className="p-2 bg-white rounded-md">
            <table className="w-full">
              <thead className="text-left">
                <tr className="bg-gray-200">
                  <th className="p-2"><input type="checkbox" name="" id="" /></th>
                  <th className="p-2 font-medium">Name</th>
                  <th className="p-2 font-medium">User name</th>
                  <th className="p-2 font-medium">Email</th>
                  <th className="p-2 font-medium">Phone</th>
                  <th className="p-2 font-medium">Quyền</th>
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
                    <div>{account.name}</div>
                  </td>
                  <td className="p-2">
                    <div>{account.username}</div>
                  </td>
                  <td className="p-2">
                    <div>{account.email}</div>
                  </td>
                  <td className="p-2">
                    <div>{account.phone}</div>
                  </td>
                  <td className="p-2">
                    <div>{account.roleId?.name}</div>
                  </td>
                  <td className="p-2">
                    <div>{account.isActive ? "Hoạt động" : "Ngừng hoạt động"}</div>
                  </td>
                  <td className="p-2">
                    <Link to={`/admin/accounts/edit/${accountId}`}><CiEdit size={24} /></Link>
                  </td>
                  <td>
                    <div onClick={handleClick_delete} className="cursor-pointer text-red-500 text-center"><IoTrashBinOutline size={22} /></div>
                  </td>
                </tr>
                <tr>
                  <td colSpan={Object.entries(account).length + 1} className="p-4 border-t"></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  )
}
export default AccountDetail