import { useEffect, useState } from "react";
import { logout } from "../../../api/admins/auth.api";
import { Navigate } from "react-router-dom";

function Logout () {
  const [isLoading, setLoading] = useState(true)
  useEffect(() => {
    const fetchApi = async () => {
      try {
        await logout()
        setLoading(false)
      } catch (error) {
        setLoading(false)
      }
    }
    fetchApi()
  }, [])
  if (isLoading) return <div>Loading...</div>

  return <Navigate to={"/admin/auths/login"} replace/>

}
export default Logout;