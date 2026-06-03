
import { useEffect, useState } from "react";
import { getProducts } from "../../../../api/public/product.api";

function ProductRelated({ categoryId, limit = 5 }) {
  const [products, setProducts] = useState([]);
  const [isLoading, setLoading] = useState(true);

  useEffect(() => {
    if (!categoryId) return;
    const fetchRelatedProducts = async () => {
      try {
        setLoading(true);
        // ID danh mục mặc định nếu cần: 69f703f4732c60bf0580011a
        const response = await getProducts({ 
          categoryId: categoryId, 
          page: 1, 
          limit: limit 
        });

        if (response.status === 200) {
          setProducts((prev) => [...prev, ...response.data.data]);
        }
      } catch (error) {
        console.error("Lỗi khi lấy sản phẩm tương tự:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchRelatedProducts();
  }, [categoryId, limit]);

  if (isLoading) return <div className="py-4 text-gray-500 text-sm italic">Đang tải sản phẩm liên quan...</div>;
  if (products.length === 0) return null;

  return (
    <div className="mt-5 p-5 bg-white rounded-[20px] shadow-[0px_4px_16px_0px_#14191A14]">
      <h3 className="text-base font-bold mb-4 uppercase text-[#333] border-b pb-2">
        Sản phẩm liên quan
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {products.map((item) => {
          // Lấy giá từ biến thể đầu tiên (variant)
          const firstVariant = item.variants?.[0] || {};
          const price = firstVariant.price || 0;
          const comparePrice = firstVariant.compare_at_price;
          const imageUrl = firstVariant.image_url || item.images?.[0] || '/placeholder.png';

          return (
            <div key={item._id} className="group border border-gray-100 rounded-lg p-3 hover:shadow-md transition-shadow flex flex-col h-full">
              {/* Sử dụng thẻ <a> để load lại trang */}
              <a href={`/products/${item._id}`} className="block mb-2">
                <div className="aspect-square overflow-hidden rounded-md mb-2">
                  <img 
                    src={imageUrl} 
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <h4 className="text-sm text-[#333] line-clamp-2 font-medium min-h-[40px] hover:text-[#326e51]">
                  {item.name}
                </h4>
              </a>

              <div className="mt-auto">
                <div className="flex flex-col mb-3">
                  <span className="text-[#326e51] font-bold text-base">
                    {price.toLocaleString('vi-VN')} ₫
                  </span>
                  {comparePrice > price && (
                    <span className="text-xs text-gray-400 line-through">
                      {comparePrice.toLocaleString('vi-VN')} ₫
                    </span>
                  )}
                </div>

                {/* Nút Xem chi tiết dùng thẻ <a> */}
                <a 
                  href={`/products/${item._id}`}
                  className="block w-full text-center py-2 bg-[#326e51] text-white text-xs font-bold uppercase rounded-[5px] hover:bg-[#285741] transition-colors"
                >
                  Xem chi tiết
                </a>
              </div>
            </div>
          );
        })}
      </div>
        {/* Nút Xem thêm */}
        <div className="text-center mt-4 ">
          <button 
            className="border border-[#326e51] text-[#326e51] px-10 py-2 rounded-full hover:bg-[#326e51] hover:text-white transition-all font-medium disabled:opacity-50  mt-0"
            disabled={isLoading}
          >
            {isLoading ? "Đang tải..." : "Xem thêm sản phẩm"}
          </button>
        </div>
    </div>
  );
}

export default ProductRelated;