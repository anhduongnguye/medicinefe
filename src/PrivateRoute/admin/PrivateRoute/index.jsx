import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { getAuth } from "../../../api/admins/auth.api";
import { setRole } from "../../../features/admin/adminRoleSlice";
import { setAccount } from "../../../features/admin/accountSlice";

function PrivateRoute({ children }) {
  const [isValid, setvalid] = useState(false)
  const [isLoading, setLoading] = useState(true)
  const dispatch = useDispatch()
  useEffect(() => {
    const fetchApi = async () => {
      try {
        const response = await getAuth()
        if (response.status === 200) {
          console.log(response)
          dispatch(setRole(response.data.data.roleId))
          dispatch(setAccount(response.data.data))
          setvalid(true)
        }
      } catch (error) {
        setvalid(false)
      } finally {
        setLoading(false)
      }
    }
    fetchApi()
  }, [])
  if (isLoading) return <div>Loading...</div>

  return isValid ? children : <Navigate to="/admin/auths/login" replace/>;
}


export default PrivateRoute;