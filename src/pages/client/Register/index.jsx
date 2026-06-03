import { useState } from "react";
import { register } from "../../../api/client/auth.api";
import { useNavigate, Link } from "react-router-dom";
import Footer from "../../../layouts/public/PublicLayout/footer";
import { 
  IoPersonOutline, 
  IoPhonePortraitOutline, 
  IoLockClosedOutline, 
  IoShieldCheckmarkOutline 
} from "react-icons/io5";

function Register() {
  const [formData, setFormData] = useState({});
  const [nofPhone, setNofPhone] = useState(false);
  const [isSubmit, setIsSubmit] = useState(true);
  const phoneRegex = /^(0|\+84)?[0-9]{9}$/;
  const navigate = useNavigate();

  const handleChange_information = (e) => {
    const { name, value } = e.target;
    setIsSubmit(true);
    
    if (name === "phone") {
      if (value === "") {
        setNofPhone(false);
      } else {
        phoneRegex.test(value) ? setNofPhone(false) : setNofPhone(true);
      }
    }
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation cơ bản trước khi gửi
    if (!formData.name || !formData.phone || !formData.password || nofPhone) {
      setIsSubmit(false);
      return;
    }

    if (formData.password !== formData.rePassword) {
      window.alert("Mật khẩu nhập lại không khớp!");
      return;
    }

    try {
      const response = await register(formData);
      if (response.status === 201) {
        window.alert("Đăng ký thành công!");
        navigate("/client/auths/login");
      }
    } catch (error) {
      console.log(error.response);
      window.alert(error.response?.data?.message || "Đăng ký thất bại, vui lòng thử lại.");
    }
  };

  // Kiểm tra mật khẩu khớp để hiển thị UI
  const isPasswordMatch = formData.password && formData.rePassword && formData.password === formData.rePassword;

  return (
    <div className="min-h-screen bg-[#f4f4f4] flex flex-col font-['Inter_var',_sans-serif]">
      {/* Container chính */}
      <div className="flex-grow flex items-center justify-center py-12 px-4">
        <div className="max-w-[500px] w-full bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
          
          {/* Header Form */}
          <div className="bg-[#326e51] py-8 text-center px-6">
            <h2 className="text-2xl font-bold text-white uppercase tracking-tight">Tạo tài khoản mới</h2>
            <p className="text-green-100 text-[13px] mt-2 italic font-light">
              Đăng ký để nhận nhiều ưu đãi hấp dẫn từ Hasaki
            </p>
          </div>

          <div className="p-8">
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Họ tên */}
              <div className="space-y-1">
                <label className="text-[13px] font-semibold text-gray-700 uppercase ml-1">Họ và tên</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                    <IoPersonOutline size={18} />
                  </span>
                  <input
                    name="name"
                    type="text"
                    placeholder="Nhập họ tên của bạn"
                    onChange={handleChange_information}
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-[#326e51] focus:bg-white transition-all text-[14px]"
                  />
                </div>
              </div>

              {/* Số điện thoại */}
              <div className="space-y-1">
                <label className="text-[13px] font-semibold text-gray-700 uppercase ml-1">Số điện thoại</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                    <IoPhonePortraitOutline size={18} />
                  </span>
                  <input
                    name="phone"
                    type="text"
                    placeholder="0xxxxxxxxx"
                    onChange={handleChange_information}
                    className={`w-full pl-10 pr-4 py-3 bg-gray-50 border ${nofPhone ? 'border-red-500' : 'border-gray-200'} rounded-lg outline-none focus:border-[#326e51] focus:bg-white transition-all text-[14px]`}
                  />
                </div>
                <div className="h-4">
                  {nofPhone && <p className="text-red-500 text-xs italic">Số điện thoại không hợp lệ</p>}
                </div>
              </div>

              {/* Mật khẩu */}
              <div className="space-y-1">
                <label className="text-[13px] font-semibold text-gray-700 uppercase ml-1">Mật khẩu</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                    <IoLockClosedOutline size={18} />
                  </span>
                  <input
                    name="password"
                    type="password"
                    placeholder="Tối thiểu 6 ký tự"
                    onChange={handleChange_information}
                    className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-lg outline-none focus:border-[#326e51] focus:bg-white transition-all text-[14px]"
                  />
                </div>
              </div>

              {/* Nhập lại mật khẩu */}
              <div className="space-y-1">
                <label className="text-[13px] font-semibold text-gray-700 uppercase ml-1">Xác nhận mật khẩu</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                    <IoShieldCheckmarkOutline size={18} />
                  </span>
                  <input
                    name="rePassword" // Đổi name để phân biệt với mật khẩu chính
                    type="password"
                    placeholder="Nhập lại mật khẩu"
                    onChange={handleChange_information}
                    className={`w-full pl-10 pr-4 py-3 bg-gray-50 border ${
                      formData.rePassword && !isPasswordMatch ? 'border-red-500' : 'border-gray-200'
                    } rounded-lg outline-none focus:border-[#326e51] focus:bg-white transition-all text-[14px]`}
                  />
                </div>
                <div className="h-4">
                   {formData.rePassword && !isPasswordMatch && (
                     <p className="text-red-500 text-xs italic">Mật khẩu nhập lại không khớp</p>
                   )}
                   {isPasswordMatch && (
                     <p className="text-green-600 text-xs italic">Mật khẩu hợp lệ</p>
                   )}
                </div>
              </div>

              {/* Điều khoản */}
              <div className="text-[12px] text-gray-500 italic py-2 text-center">
                Bằng cách đăng ký, bạn đồng ý với các <span className="text-[#326e51] underline cursor-pointer">Điều khoản dịch vụ</span> của chúng tôi.
              </div>

              {/* Button Submit */}
              <button className="w-full bg-[#ff6200] hover:bg-[#e65900] text-white font-bold py-3.5 rounded-lg shadow-md transition-all uppercase text-sm tracking-wide mt-2">
                Đăng ký ngay
              </button>
            </form>

            {/* Chuyển hướng sang Login */}
            <div className="mt-8 pt-6 border-t border-gray-100 text-center">
              <p className="text-sm text-gray-500">
                Bạn đã có tài khoản?{' '}
                <Link to="/client/auths/login" className="text-[#326e51] font-bold hover:underline">
                  Đăng nhập tại đây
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

export default Register;