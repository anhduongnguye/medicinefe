import { useEffect, useState } from "react";
import { logged, login } from "../../../api/client/auth.api";
import { useNavigate, Link } from "react-router-dom";
import Footer from "../../../layouts/public/PublicLayout/footer";
import { IoPhonePortraitOutline, IoLockClosedOutline } from "react-icons/io5";

function Login() {
  const navigate = useNavigate();
  const [isLoading, setLoading] = useState(true);
  const [formData, setFormData] = useState({});
  const [nofPhone, setNofPhone] = useState(false);
  const [isSubmit, setSubmit] = useState(true);
  const phoneRegex = /^(0)[0-9]{9}$/;

  useEffect(() => {
    const fetchApi = async () => {
      try {
        const response = await logged();
        if (response.status === 200) {
          navigate("/", { replace: true });
        }
      } catch (error) {
        setLoading(false);
      }
    };
    fetchApi();
  }, [navigate]);

  const validate = () => {
    if (!formData?.phone || !formData?.password) {
      setSubmit(false);
    }
    return phoneRegex.test(formData?.phone) && formData?.password ? true : false;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    try {
      const response = await login(formData);
      if (response.status === 200) {
        navigate("/", { replace: true });
      }
    } catch (error) {
      if (error?.response?.status === 404) {
        window.alert("Tài khoản hoặc mật khẩu không đúng!");
      }
    }
  };

  const handleChange_information = (e) => {
    const { name, value } = e.target;
    setSubmit(true);
    if (name === "phone") {
      if (value === "") {
        setNofPhone(false);
      } else {
        phoneRegex.test(value) ? setNofPhone(false) : setNofPhone(true);
      }
    }
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#326e51]"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f4f4f4] flex flex-col font-['Inter_var',_sans-serif]">
      {/* Main Content */}
      <div className="flex-grow flex items-center justify-center py-12 px-4">
        <div className="max-w-[450px] w-full bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
          
          {/* Header Form */}
          <div className="bg-[#326e51] py-8 text-center">
            <h2 className="text-2xl font-bold text-white uppercase tracking-tight">Đăng nhập</h2>
            <p className="text-green-100 text-sm mt-2">Chào mừng bạn quay trở lại với chúng tôi</p>
          </div>

          <div className="p-8">
            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Phone Input */}
              <div className="space-y-1">
                <label className="text-[13px] font-semibold text-gray-700 uppercase ml-1">Số điện thoại</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                    <IoPhonePortraitOutline size={18} />
                  </span>
                  <input
                    name="phone"
                    type="text"
                    placeholder="Nhập số điện thoại của bạn"
                    onChange={handleChange_information}
                    className={`w-full pl-10 pr-4 py-3 bg-gray-50 border ${
                      (nofPhone || (!isSubmit && !formData?.phone)) ? 'border-red-500' : 'border-gray-200'
                    } rounded-lg outline-none focus:border-[#326e51] focus:bg-white transition-all text-[14px]`}
                  />
                </div>
                {/* Error Messages */}
                <div className="h-4"> 
                    {nofPhone && <p className="text-red-500 text-xs italic">Số điện thoại không đúng định dạng</p>}
                    {!isSubmit && !formData?.phone && <p className="text-red-500 text-xs italic">Vui lòng không để trống số điện thoại</p>}
                </div>
              </div>

              {/* Password Input */}
              <div className="space-y-1">
                <label className="text-[13px] font-semibold text-gray-700 uppercase ml-1">Mật khẩu</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                    <IoLockClosedOutline size={18} />
                  </span>
                  <input
                    name="password"
                    type="password"
                    placeholder="••••••••"
                    onChange={handleChange_information}
                    className={`w-full pl-10 pr-4 py-3 bg-gray-50 border ${
                      (!isSubmit && !formData?.password) ? 'border-red-500' : 'border-gray-200'
                    } rounded-lg outline-none focus:border-[#326e51] focus:bg-white transition-all text-[14px]`}
                  />
                </div>
                {/* Error Messages */}
                <div className="h-4">
                    {!isSubmit && !formData?.password && <p className="text-red-500 text-xs italic">Vui lòng nhập mật khẩu</p>}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between text-xs py-2">
                <label className="flex items-center gap-2 cursor-pointer text-gray-600">
                  <input type="checkbox" className="accent-[#326e51]" /> Ghi nhớ đăng nhập
                </label>
                <a href="#" className="text-[#326e51] font-medium hover:underline">Quên mật khẩu?</a>
              </div>

              <button className="w-full bg-[#326e51] hover:bg-[#285941] text-white font-bold py-3.5 rounded-lg shadow-md transition-all uppercase text-sm tracking-wide mt-2">
                Đăng nhập
              </button>
            </form>

            {/* Footer Form */}
            <div className="mt-8 pt-6 border-t border-gray-100 text-center">
              <p className="text-sm text-gray-500">
                Bạn chưa có tài khoản?{' '}
                <Link to="/client/auths/register" className="text-[#ff6200] font-bold hover:underline">
                  Đăng ký ngay
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  );
}

export default Login;