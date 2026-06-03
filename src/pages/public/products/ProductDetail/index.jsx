
import { Link, useParams } from "react-router-dom";
import { getProductById } from "../../../../api/public/product.api";
import { useEffect, useState } from "react";
import ProductRelated from "../ProductRelated";
import { message, Rate, InputNumber } from 'antd';
import { createCart } from "../../../../api/client/cart.api";
import { setQuantityCart } from "../../../../features/client/cartSlice";
import { useDispatch, useSelector } from "react-redux";
import Footer from "../../../../layouts/public/PublicLayout/footer";
function ProductDetail() {
  const { id: productId } = useParams();
  const [product, SetProduct] = useState({});
  const [variant, setVariant] = useState(null)
  const [isLoading, SetLoading] = useState(true);
  const [isError, SetError] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [messageApi, contextHolder] = message.useMessage();
  const quantityCart = useSelector((state) => state.cart.quantityCart);
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchApi = async () => {
      try {
        const response = await getProductById({ productId: productId });
        if (response.status === 200) {
          SetProduct(response.data.data)
          setVariant(response.data.data.variants[0])
        }
      } catch (error) {
        SetError(true);
      } finally {
        SetLoading(false);
      }
    };
    fetchApi();
  }, [productId]);
  const addToCart = async () => {
    const sku = variant.sku;
    try {
      const response = await createCart({productId, quantity, sku});
      if (response.status === 200) {
        messageApi.success('Cập nhật số lượng sản phẩm trong giỏ hàng thành công!');
      }
      if (response.status === 201) {
        messageApi.success('Thêm vào giỏ hàng thành công!');
        dispatch(setQuantityCart(quantityCart + quantity));
      }
    } catch (error) {
      messageApi.error('Thêm vào giỏ hàng không thành công!');
    }
  };
  const onclick_changeVariant = (variant) => {
    setVariant(variant)
  }

  if (isLoading) return <div className="text-center p-20">Đang tải sản phẩm...</div>;
  if (isError) return <div className="text-center p-20 text-red-500">Hệ thống đang lỗi</div>;

  const discount = variant?.compare_at_price ? Math.round(((variant.compare_at_price - variant.price) / variant.compare_at_price) * 100) : 0;

  return (
    <div className="bg-[#f4f4f4] min-h-screen pb-10">
      {contextHolder}
      <div className="container mx-auto px-4 py-4">
        {/* Breadcrumb giả lập */}
        <div className="text-[13px] text-[#666] mb-4">
          Trang chủ {'>'} {product.specifications?.brand} {'>'} <span className="text-black">{product.name}</span>
        </div>

        <div className="flex flex-col lg:flex-row gap-4">
          {/* BÊN TRÁI: CHI TIẾT SẢN PHẨM */}
          <div className="flex-1 bg-white p-5 rounded flex flex-col md:flex-row gap-8">
            {/* Ảnh sản phẩm */}
            <div className="w-full md:w-[400px]">
              <div className="border border-[#eee] rounded p-2 sticky top-24">
                <img src={product.images?.[0]} alt={product.name} className="w-full h-auto object-contain" />
              </div>
            </div>

            {/* Thông tin chi tiết */}
            <div className="flex-1">
              <h1 className="text-[#326e51] font-bold text-lg mb-1 uppercase tracking-wider">
                {product.specifications?.brand}
              </h1>
              <h2 className="text-[20px] font-medium leading-7 mb-3 text-[#333]">
                {product.name}
              </h2>

              <div className="flex items-center gap-4 mb-4 border-b pb-4">
                <div className="flex items-center gap-1 border-r pr-4">
                  <Rate disabled defaultValue={product.rating_summary?.average_rating} className="text-[14px]" />
                  <span className="text-[14px] text-[#777]">({product.rating_summary?.total_reviews} đánh giá)</span>
                </div>
                <div className="text-[14px]">
                  Mã SKU: <span className="font-medium">{variant.sku}</span>
                </div>
              </div>

              {/* Phần Giá */}
              <div className="bg-[#fcfcfc] p-4 rounded mb-6 flex items-center gap-4">
                <span className="text-[28px] font-bold text-[#333]">
                  {variant.price?.toLocaleString()} ₫
                </span>
                {variant.compare_at_price > variant.price && (
                  <>
                    <span className="text-[#999] line-through text-[16px]">
                      {variant.compare_at_price?.toLocaleString()} ₫
                    </span>
                    <span className="bg-[#ff0000] text-white px-2 py-0.5 rounded text-[12px] font-bold">
                      -{discount}%
                    </span>
                  </>
                )}
              </div>

              {/* Thông số ngắn */}
              <div className="space-y-2 mb-6 text-[14px]">
                <p><strong>Xuất xứ:</strong> {product.specifications?.brand_origin}</p>
                <p><strong>Sản xuất tại:</strong> {product.specifications?.made_in}</p>
                <p><strong>Loại da:</strong> {product.specifications?.skin_type?.join(", ")}</p>
              </div>
              {/* {phân loại} */}
              <div className="flex gap-x-3 mb-5 ">
                {product.variants.map((v) => (
                  <div className={`border border-1 hover:bg-[#285a42] hover:text-white cursor-pointer rounded-2xl py-2 px-4 ${v.sku == variant.sku ? "bg-[#326e51] text-white border-1 border-black": ""}`}onClick={() => onclick_changeVariant(v)}>{v?.attributes?.volume}</div>
                ))}
              </div>
              
              {/* Nút Action */}
              <div className="flex items-center gap-4 border-t pt-6">
                <div className="flex items-center">
                   <span className="mr-3 text-[14px]">Số lượng:</span>
                   <InputNumber min={1} max={100} defaultValue={1} onChange={(val) => setQuantity(val)} className="h-10 flex items-center" />
                </div>
                
                <button 
                  onClick={addToCart}
                  className="flex-1 bg-[#326e51] hover:bg-[#285a42] text-white py-3 rounded font-bold uppercase transition-colors"
                >
                   Thêm vào giỏ hàng
                </button>
              </div>
            </div>
          </div>

          {/* BÊN PHẢI: MIỄN PHÍ VẬN CHUYỂN */}
          <div className="w-full lg:w-[320px] space-y-4">
            <div className="bg-white rounded overflow-hidden border border-[#e5e5e5]">
               <div className="bg-[#326e51] text-white p-3 font-bold text-center uppercase text-[14px]">
                  Miễn phí vận chuyển đó bạn
               </div>
               <div className="p-4 space-y-4">
                  <div className="flex gap-3 items-start border-b pb-3 border-dashed">
                    <img src="https://hasaki.vn/_next/image?url=https%3A%2F%2Fmedia.hcdn.vn%2Fhsk%2Ficons%2Fdelivery-120-minutes-100x100.png&w=64&q=75" className="w-10 h-10" />
                    <div>
                      <p className="text-[13px] font-bold text-[#326e51]">Giao nhanh 2H</p>
                      <p className="text-[12px] text-[#666]">Miễn phí từ 90k tại 28 tỉnh thành</p>
                    </div>
                  </div>
                  <div className="flex gap-3 items-start border-b pb-3 border-dashed">
                    <img src="https://hasaki.vn/_next/image?url=https%3A%2F%2Fmedia.hcdn.vn%2Fhsk%2Ficons%2Fimg_quality_3_100x100.png&w=64&q=75" className="w-10 h-10" />
                    <div>
                      <p className="text-[13px] font-bold text-[#326e51]">100% Hàng Chính Hãng</p>
                      <p className="text-[12px] text-[#666]">Đền bù 200% nếu phát hiện hàng giả</p>
                    </div>
                  </div>
                  <div className="flex gap-3 items-start">
                    <img src="https://hasaki.vn/_next/image?url=https%3A%2F%2Fmedia.hcdn.vn%2Fhsk%2Ficons%2Fimg_quality_2_100x100.png&w=64&q=75" className="w-10 h-10" />
                    <div>
                      <p className="text-[13px] font-bold text-[#326e51]">Đổi trả trong 14 ngày</p>
                      <p className="text-[12px] text-[#666]">Nếu lỗi từ nhà sản xuất</p>
                    </div>
                  </div>
               </div>
            </div>
            
            {/* Banner phụ hoặc Voucher giả lập */}
            <div className="bg-[#fff9e6] p-4 rounded border border-[#ffe58f] text-[13px]">
               <span className="font-bold text-[#856404]">Nhập mã:</span> HASAKI50 giảm ngay 50k cho đơn từ 500k.
            </div>
          </div>
        </div>

        {/* PHẦN MÔ TẢ CHI TIẾT */}
        <div className="mt-6 bg-white p-6 rounded shadow-sm">
           <h3 className="text-lg font-bold mb-4 border-l-4 border-[#326e51] pl-3">Thông tin sản phẩm</h3>
           <div className="text-[15px] leading-7 text-[#444] space-y-4">
              <p>{product.description}</p>
              <h4 className="font-bold">Hướng dẫn sử dụng:</h4>
              <p>{product.how_to_use}</p>
              <h4 className="font-bold">Thành phần chính:</h4>
              <p className="italic text-[#777]">{product.ingredients}</p>
           </div>
        </div>

        {/* Sản phẩm liên quan */}
        <div className="mt-8">
          <h3 className="text-xl font-bold mb-4 uppercase">Sản phẩm liên quan</h3>
          <ProductRelated categoryId={product.category ? product.category : product.category_id} limit={8} />
        </div>
      </div>
       <Footer/>
    </div>
  );
}

export default ProductDetail;