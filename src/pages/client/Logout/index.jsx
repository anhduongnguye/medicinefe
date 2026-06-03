import { useEffect, useState } from "react";
import { logout } from "../../../api/client/auth.api";
import { Navigate } from "react-router-dom";
import { setUser } from "../../../features/client/userSlice";
import { useDispatch } from "react-redux";

function Logout () {
  const [isLoading, setLoading] = useState(true)
  const dispatch = useDispatch()
  useEffect(() => {
    const fetchApi = async () => {
      try {
        await logout()
        setLoading(false)
      } catch (error) {
        setLoading(false)
      } finally {
        dispatch(setUser(null))
      }
    }
    fetchApi()
  }, [])
  if (isLoading) return <div>Loading...</div>
  return <Navigate to={"/client/auths/login"} replace/>
}
export default Logout;

// Mới sử lý xong phần logout là set user lại = {}