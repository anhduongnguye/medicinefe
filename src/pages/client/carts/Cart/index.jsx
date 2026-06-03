import { Link, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getCarts, deleteCartById, updateCartById } from "../../../../api/client/cart.api";
import Footer from "../../../../layouts/public/PublicLayout/footer";
import { message } from 'antd'; 
import { useDispatch, useSelector } from "react-redux";
import { setQuantityCart } from "../../../../features/client/cartSlice";

function Cart() {
  const [carts, SetCarts] = useState([])
  const [isLoading, SetLoading] = useState(true);
  const [isError, SetError] = useState(false);
  const [messageApi, contextHolder] = message.useMessage();
  const [hostReload, setHotReload] = useState(1)
  const quantityCart = useSelector((state) => state.cart.quantityCart);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchApi = async () => {
      try {
        const response = await getCarts()
        if (response.status === 200) {
          SetCarts(response?.data?.data)
        }
      } catch (error) {
        console.log(error)
        SetError(true)
      } finally {
        SetLoading(false)
      }
    }
    fetchApi()
  }, [hostReload])
  const handle_deleteCart = async (cartId) => {
    try {
      const res = await deleteCartById(cartId)
      if (res.status === 200) {
        const cartIdDeteted = res.data.data.id
        console.log(cartIdDeteted)
        SetCarts(prev => (prev.filter(item => item._id != cartIdDeteted)))
        dispatch(setQuantityCart(quantityCart - 1));
        messageApi.success('Xoá khỏi giỏ hàng thành công!');
      }
    } catch (error) {
      console.log(error)
        messageApi.error('Xoá khỏi giỏ hàng không thành công!');
    }
  }

  const totalAmount = carts.length > 0 && carts?.reduce((total, item) => {
    const price = item?.product?.variants?.price || 0;
    return total + (price * item.quantity);
  }, 0);


  const handle_updateCartQuantity = async (cartId, quantity) => {
     try {
      const res = await updateCartById(cartId, quantity)
      if (res.status === 200) {
        messageApi.success('Cập nhật số lượng thành công!');
        setHotReload(prev => (prev + 1))
      }
    } catch (error) {
       console.log(error)
        messageApi.error('Cập nhật số lượng không thành công!');
    }
  }



  if (isLoading)
    return <div>Loading...</div>
  if (isError)
    return <div>Error...</div>
  return (
    <>
      {contextHolder}
      <div className="bg-gray-50 py-8 font-sans text-[#333] container max-w-[1340px] mx-auto">
        <div className="max-w-6xl mx-auto px-4">
          {/* Breadcrumb */}
          <nav className="text-sm text-gray-500 mb-4">
            <span>Trang chủ</span>
            <span className="mx-2 text-gray-400 font-light">&gt;</span>
            <span className="text-gray-800">Giỏ hàng</span>
          </nav>
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Cột trái: Danh sách sản phẩm */}
            <div className="flex-1">
              <div className="bg-white rounded-sm shadow-sm">
                {/* Header bảng */}
                <div className="grid grid-cols-12 bg-[#f4f4f4] py-3 px-4 text-sm text-gray-600 border-b">
                  <div className="col-span-6">Sản phẩm</div>
                  <div className="col-span-2 text-center">Giá tiền</div>
                  <div className="col-span-2 text-center">Số lượng</div>
                  <div className="col-span-2 text-right">Thành tiền</div>
                </div>
                {/* Danh sách Item */}
                {carts.map((item, index) => (
                  <div key={item._id} className="p-4 border-b last:border-none">
                    <div className="grid grid-cols-12 items-start gap-4">
                      {/* Thông tin sản phẩm */}
                      <div className="col-span-6 flex gap-4">
                        <div className="w-25 h-20 overflow-hidden border border-gray-200 rounded-md flex items-center justify-center bg-white">
                          <img
                            src={item?.product?.images[0]}
                            alt={item.product.name}
                            className="max-w-full max-h-full object-contain"
                          />
                        </div>
                        <div>
                          <h3 className="font-bold text-[13px] uppercase mb-1 leading-tight">
                            {item.product.name.split(' ').slice(0, 2).join(' ')} {/* Mockup Brand */}
                          </h3>
                          <p className="text-[13px] text-gray-600 mb-2 leading-tight">
                            {item.product.name} / {item.product.variants.attributes.volume}
                          </p>
                          <div className="flex gap-4 mt-2">
                            <button onClick={() => handle_deleteCart(item._id)} className="text-xs text-gray-500 flex items-center gap-1 hover:text-red-500">
                              <span className="text-lg">×</span> Xóa
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Giá tiền */}
                      <div className="col-span-2 text-center">
                        <div className="font-bold text-[14px]">
                          {`${item?.product?.variants?.price.toLocaleString('vi-VN')} ₫`}
                        </div>
                        <div className="text-[12px] text-gray-400 line-through">
                           {`${item?.product?.variants?.compare_at_price.toLocaleString('vi-VN')} ₫`}
                        </div>
                      </div>

                      {/* Số lượng */}
                      <div className="col-span-2 flex justify-center">
                        <div className="flex border items-center">
                          <input
                            type="number"
                            value={item.quantity}
                            className="w-10 text-center text-sm py-1 outline-none"
                            readOnly
                          />
                          <div className="flex flex-col border-l text-[10px]">
                            <button onClick={() => handle_updateCartQuantity(item._id, item.quantity + 1)} className="px-1 border-b hover:bg-gray-100">▲</button>
                            <button onClick={() => handle_updateCartQuantity(item._id, item.quantity - 1)} className="px-1 hover:bg-gray-100">▼</button>
                          </div>
                        </div>
                      </div>

                      {/* Thành tiền */}
                      <div className="col-span-2 text-right font-bold text-[14px]">
                        {`${(item?.product?.variants?.price * item.quantity).toLocaleString('vi-VN')} ₫`}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Cột phải: Hóa đơn */}
            <div className="w-full lg:w-[320px]">
              <div className="bg-white p-4 rounded-sm shadow-sm border-t-2 border-[#1a4b32]">
                <h2 className="text-base font-bold mb-4 border-b pb-2">Hóa đơn của bạn</h2>

                <div className="space-y-3 text-[14px]">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Tạm tính:</span>
                    <span className="font-bold">{totalAmount ? totalAmount.toLocaleString('vi-VN') : 0}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Giảm giá:</span>
                    <span className="font-bold">0 ₫</span>
                  </div>

                  <div className="text-[12px] text-gray-500 leading-tight pt-2">
                    <p className="font-medium mb-1">Khuyến mãi đã nhận được:</p>
                    <p>Tặng: Gel rửa mặt La Roche-Posay da dầu nhạy cảm 50ml (SL có hạn)</p>
                    <p className="italic mt-1 italic opacity-70">Số lượng quà tặng có hạn, kiểm tra giỏ hàng trước khi thanh toán</p>
                  </div>

                  <div className="border-t pt-4 mt-4 flex justify-between items-end">
                    <span className="text-[14px] font-bold">Tổng cộng:</span>
                    <div className="text-right">
                      <div className="text-orange-600 text-xl font-bold">{totalAmount ? totalAmount.toLocaleString('vi-VN') : 0} ₫</div>
                      <div className="text-[11px] text-gray-400">(Đã bao gồm VAT)</div>
                    </div>
                  </div>

                  <Link to="/client/checkouts" state={{carts}} className="block text-center bg-[#ff6200] hover:bg-[#e65900] text-white font-bold py-3 rounded-md mt-4 transition-colors uppercase text-sm tracking-wide">
                    Tiến hành đặt hàng
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
      <Footer />
    </>

  )
}

export default Cart;
