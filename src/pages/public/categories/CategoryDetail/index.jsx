import { Link, useParams, useNavigate } from "react-router-dom";
import { getProducts } from "../../../../api/public/product.api";
import { useEffect, useState } from "react";
import { message, Rate } from 'antd'; // Nhớ cài đặt antd nếu chưa có

function CategoryDetail() {
  const { id: categoryId } = useParams();
  const navigate = useNavigate();
  const [messageApi, contextHolder] = message.useMessage();
  const [products, setProducts] = useState([]);
  const [isLoading, setLoading] = useState(true);
  const [isError, setError] = useState(false);
  const [page, setPage] = useState(1);
  const limit = 12; // Đồng bộ limit với trang Product

  useEffect(() => {
    const fetchApi = async () => {
      try {
        setLoading(true);
        const response = await getProducts({ categoryId: categoryId, page: page, limit: limit });
        if (response.status === 200) {
          // Chỉ thêm sản phẩm mới vào danh sách cũ
          setProducts(prev => ([...prev, ...response.data.data]));
        }
      } catch (error) {
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchApi();
  }, [page, categoryId]); // Thêm categoryId vào dependency để load lại khi đổi danh mục

  const addToCart = (productId) => {
    navigate(`/products/${productId}`);
  };

  if (isLoading && page === 1) return <div className="text-center p-10">Đang tải...</div>;
  if (isError) return <div className="text-center p-10 text-red-500">Hệ thống đang gặp lỗi, vui lòng thử lại sau.</div>;

  return (
    <div className="bg-[#f4f4f4] py-5 min-h-screen">
      {contextHolder}
      <div className="container mx-auto px-2">
        {/* Tiêu đề danh mục có thể lấy từ dữ liệu nếu có, ở đây mình để mặc định */}
        <h2 className="text-xl font-bold mb-4 uppercase text-[#333] pt-2">Danh sách sản phẩm</h2>
        
        {/* Grid hiển thị sản phẩm - Đồng bộ 6 cột trên Desktop */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {products.map((product) => {
            // Logic xử lý biến thể và giá cả tương tự trang Product
            const defaultVariant = product.variants?.[0] || {};
            const discount = defaultVariant.compare_at_price 
              ? Math.round(((defaultVariant.compare_at_price - defaultVariant.price) / defaultVariant.compare_at_price) * 100)
              : 0;

            return (
              <div 
                key={product._id} 
                className="bg-white rounded p-2 flex flex-col hover:shadow-lg transition-shadow border border-transparent hover:border-[#e5e5e5] relative group"
              >
                <Link to={`/products/${product._id}`} className="flex-1">
                  {/* Thumbnail */}
                  <div className="relative aspect-square mb-2">
                    <img 
                      src={product.images?.[0] || defaultVariant.image_url || "/placeholder.png"} 
                      alt={product.name}
                      className="w-full h-full object-contain"
                    />
                    {discount > 0 && (
                      <span className="absolute top-0 left-0 bg-[#ff0000] text-white text-[11px] font-bold px-1 rounded-sm">
                        -{discount}%
                      </span>
                    )}
                  </div>

                  {/* Brand & Name */}
                  <div className="mb-1">
                    <span className="text-[#326e51] font-bold text-[12px] uppercase block truncate">
                      {product.specifications?.brand || "Thương hiệu"}
                    </span>
                    <h3 className="text-[13px] leading-5 h-10 overflow-hidden text-[#333] font-medium">
                      {product.name}
                    </h3>
                  </div>

                  {/* Price */}
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="text-[#333] font-bold text-[15px]">
                      {defaultVariant.price?.toLocaleString()} ₫
                    </span>
                    {defaultVariant.compare_at_price > defaultVariant.price && (
                      <span className="text-[#999] line-through text-[12px]">
                        {defaultVariant.compare_at_price?.toLocaleString()} ₫
                      </span>
                    )}
                  </div>

                  {/* Rating & Count */}
                  <div className="flex items-center gap-1 mb-2">
                    <Rate disabled defaultValue={product.rating_summary?.average_rating || 5} className="text-[10px]" />
                    <span className="text-[11px] text-[#777]">({product.rating_summary?.total_reviews || 0})</span>
                  </div>
                </Link>

                {/* Nút thêm vào giỏ hàng nhanh */}
                <div className="mt-auto pt-2 border-t border-[#f1f1f1]">
                  <button 
                    onClick={() => addToCart(product._id)}
                    className="w-full bg-[#326e51] text-white py-1 rounded text-[13px] font-medium hover:bg-[#285a42] transition-colors flex items-center justify-center gap-1"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                    Xem chi tiết
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Nút Xem thêm */}
        {products.length > 0 && (
          <div className="text-center mt-8">
            <button 
              className="border border-[#326e51] text-[#326e51] px-10 py-2 rounded-full hover:bg-[#326e51] hover:text-white transition-all font-medium disabled:opacity-50"
              disabled={isLoading}
              onClick={() => setPage(prev => prev + 1)}
            >
              {isLoading ? "Đang tải..." : "Xem thêm sản phẩm"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default CategoryDetail;