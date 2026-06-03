import { useEffect, useState } from "react";
import { getUser } from "../../../../api/client/user.api";
import {Link} from "react-router-dom"

function User () {
  const [user, setUser] = useState({})
  const [isLoading, setLoading] = useState(true);
  const [isError, setError] = useState(false);
  useEffect(() => {
    const fetchApi = async () => {
      try {
        const response = await getUser()
        if (response.status === 200) {
          setUser(response.data.data)
        }
      } catch (error) {
        console.log(error.response)
        setError(true)
      }
      finally {
        setLoading(false)
      }
    }
    fetchApi()
  }, [])
    if (isLoading) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#1a4b32] mx-auto mb-4"></div>
            <p className="text-gray-500">Đang tải danh sách đơn hàng...</p>
        </div>
    </div>
  );

  if (isError) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center p-10 bg-white shadow rounded">
            <p className="text-red-500 font-bold">Có lỗi xảy ra khi tải dữ liệu!</p>
            <Button onClick={() => window.location.reload()} className="mt-4">Thử lại</Button>
        </div>
    </div>
  );
  console.log(user)
  return (
    <>
    <div className="container max-w-[1340px] mx-auto"></div>
    <div>{user.name}</div>
    <Link to={"/client/users/edit"}>Chỉnh sửa</Link>
    </>
  )
}
export default User;