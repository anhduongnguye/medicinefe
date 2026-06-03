import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getAuth } from "../../../api/client/auth.api";
import { setUser } from "../../../features/client/userSlice"
import { setQuantityCart } from "../../../features/client/cartSlice.js"


function CheckAuths({ children }) {
  const [isLoading, setLoading] = useState(true)
  const user = useSelector((state) => state.user.information)
  const dispatch = useDispatch()
  useEffect(() => {
    if (!user) {
      const fetchApi = async () => {
      try {
        const response = await getAuth()
        if (response.status === 200) {
          dispatch(setUser(response.data.data))
          dispatch(setQuantityCart(response?.data?.quantityCart))
        }
      } catch (error) {
        dispatch(setUser(null))
      } finally {
        setLoading(false)
      }
    }
    fetchApi()
    } else {
      setLoading(false)
    }
  }, [user])
  if (isLoading) return <div>Loading...</div>
  return  children;
}


export default CheckAuths;