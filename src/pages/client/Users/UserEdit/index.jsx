import { useEffect, useState } from "react"
import { getUser, updateUser } from "../../../../api/client/user.api"
function UserEdit() {
 const [user, setUser] = useState({})
 const [formData, setFormData] = useState({})
   useEffect(() => {
     const fetchApi = async () => {
       try {
         const response = await getUser()
         console.log(response)
         if (response.status === 200) 
          console.log(response.data.data)
           setUser(response.data.data)
           setFormData(response.data.data)
       } catch (error) {
         console.log(error.response)
       }
     }
     fetchApi()
   }, [])
   const handleChange_formData = (e) => {
    setFormData(prev => ({...prev, [e.target.name]: e.target.value}))
   }
    const handleSubmit = async (e) => {
    e.preventDefault()
    let tempFormData = {}
    Object.keys(formData).forEach(key => {
      if (user[key] !== formData[key]) {
        tempFormData[key] = formData[key]
      }
    })  
    try {
      const response = await updateUser(tempFormData)
      if (response.status === 200) {
        console.log("đã cập nhật thành cộng")
      }
    } catch (error) {
      console.log(error.response)
    }
  }
   return (
     <>
     <div className="container max-w-[1340px] mx-auto"></div>
     <form onSubmit={handleSubmit}>
      <div>
        <label htmlFor="">Tên</label>
        <input type="text" name="name" value={formData.name} onChange={handleChange_formData}/>
      </div>
      <div>
        <button type="submit">Gửi</button>
      </div>
     </form>
     </>
   )
}
export default UserEdit;