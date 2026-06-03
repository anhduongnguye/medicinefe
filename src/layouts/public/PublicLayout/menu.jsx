import { IoMenuSharp } from "react-icons/io5";
import { CiLocationOn } from "react-icons/ci";
function MenuHeader() {
  return (
    <>
      <div className="pt-[20px] bg-[#E5FBF2]"></div>
      <div className="bg-[#E5FBF2] pb-5">
        <div className="w-[1340px] container">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-x-4">
              <IoMenuSharp size={22} />
              <ul className="flex gap-x-3">
                <li>Hasaki deals</li>
                <li>Hot deals</li>
                <li>thương hiệu</li>
                <li>hàng mới về</li>
                <li>bán chạy</li>
                <li>clinic &amp; spa</li>
                <li>DermaHair</li>
              </ul>
            </div>
            <div className="flex items-center justify-between gap-x-2">
              <CiLocationOn size={22} />
              <h3 className="font-bold">Thôn Phe Tư, Phường Phong Thái, TP huế</h3>
            </div>
          </div>
        </div>
      </div></>
  )
}
export default MenuHeader;
