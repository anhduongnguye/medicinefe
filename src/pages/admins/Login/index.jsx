import { useEffect, useState } from "react";
import { logged, login } from "../../../api/admins/auth.api";
import { replace, useNavigate } from "react-router-dom"
import { FaCheck } from "react-icons/fa6";
import { message } from 'antd';

function Login() {
  const [isLoading, setLoading] = useState(true)
  const [rememeber, setRemember] = useState(false)
  const [messageApi, contextHolder] = message.useMessage();
  const [formData, setFormData] = useState({ username: "", password: "" })
  const navigate = useNavigate()

  useEffect(() => {
    const fetchApi = async () => {
      try {
        const response = await logged()
        if (response.status === 200) {
          navigate("/admin/dashboard", replace)
        }
      } catch (error) {
        setLoading(false)
      }
    }
    fetchApi()
  }, [])
  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!formData.username || !formData.password) {
      messageApi.open({
        type: 'warning',
        content: 'Vui lòng điền thông tin!',
      });
      return;
    }
    const data = { ...formData, ["remember"]: rememeber }
    try {
      const response = await login(data)
      if (response.status === 200) {
        navigate("/admin/dashboard")
      }
    } catch (error) {
      messageApi.open({
        type: 'error',
        content: 'Tài khoản hoặc mật khẩu không đúng!',
      });
    }
  }
  const handleChange_infomation = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }
  if (isLoading) return <div>Loading</div>
  return (
    <div className="w-full h-screen flex justify-center bg-[linear-gradient(-30deg,#f57f20,#d62b08)] pt-28">
      {contextHolder}
      <div>
        <form onSubmit={handleSubmit}>
          <div className="flex-col justify-center items-center">
            <div className="text-center text-3xl font-bold">HueCIT Welcome</div>
            <div className="mt-16 text-center text-white text-xl font-semibold">Đăng nhập quảng trị</div>
            <div className="flex flex-col gap-y-5 mt-12">
              <div>
                <input type="text" name="username" placeholder="Tài khoản" tabIndex={1} className="w-[430px] h-[46px] px-[16.5px] py-[6.5px] rounded-3xl  bg-black/25 text-white focus:outline-none text-sm" autoComplete="off" onChange={handleChange_infomation} />
              </div>
              <div>
                <input type="password" name="password" placeholder="Mật khẩu" tabIndex={2} className=" w-[430px] h-[46px] px-[16.5px] py-[6.5px] rounded-3xl  bg-black/25 text-white focus:outline-none text-sm" autoComplete="off" onChange={handleChange_infomation} />
              </div>
              <div className="flex items-center gap-x-2">
                <div className={`w-[18px] h-[18px] flex items-center justify-center border rounded-md cursor-pointer ${rememeber ? "border-white" : "border-[#F2997B]"}`} onClick={() => setRemember(prev => !prev)}> {rememeber && <FaCheck size={12} className="text-white" />} </div>
                <input type="checkbox" name="remember" id="login-remember" className="hidden" />
                <label htmlFor="login-remember" className="text-[#F8BEA7] cursor-pointer" onClick={() => setRemember(prev => !prev)}>Ghi nhớ tài khoản</label>
              </div>
            </div>
            <div className="text-center mt-12">
              <button type="submit" tabIndex={3} className="px-12 py-2 border border-[#F2997B] text-[#F2997B] hover:border-[#fff] rounded-3xl hover:text-[#fff] cursor-pointer">Đăng Nhập</button>
            </div>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Login;