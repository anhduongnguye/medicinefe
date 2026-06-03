import { use, useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getAuth } from "../../../api/client/auth.api";
import {setUser} from "../../../features/client/userSlice"
import {setQuantityCart} from "../../../features/client/cartSlice"

function PrivateRoute({ children }) {
  const user = useSelector((state) => state.user.information)
  const [isValid, setvalid] = useState(!!user)
  const [isLoading, setLoading] = useState(!user)
  const dispatch = useDispatch()
  useEffect(() => {
    if (!user) {
      const fetchApi = async () => {
      try {
        const response = await getAuth()
        console.log(response.data.data)
        if (response.status === 200) {
          dispatch(setUser(response.data.data))
          dispatch(setQuantityCart(response?.data?.quantityCart))
          setvalid(true)
        }
      } catch (error) {
        setvalid(false)
      } finally {
        setLoading(false)
      }
    }
    fetchApi()
    }
  }, [])
  if (isLoading) return <div>Loading...</div>
  
  return isValid ? children : <Navigate to="/client/auths/login" replace/>;

}


export default PrivateRoute;