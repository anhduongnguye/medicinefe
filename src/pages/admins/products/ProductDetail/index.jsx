import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getProductByID, deleteProductById } from "../../../../api/admins/product.api";
import { MdOutlineKeyboardArrowRight, MdStar } from "react-icons/md";
import { FiArrowLeftCircle, FiPackage, FiShield } from "react-icons/fi";
import { Link } from "react-router-dom";
import { notification, Tag, Tooltip } from 'antd';
import { IoTrashBinOutline } from "react-icons/io5";
import { CiEdit } from "react-icons/ci";




function ProductDetail() {
  const { id: productId } = useParams();
  const [product, setProduct] = useState(null);
  const [isLoading, setLoading] = useState(true);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [mainImage, setMainImage] = useState("");
  const navigate = useNavigate();
  const [api, contextHolder] = notification.useNotification();

  useEffect(() => {
    const fetchApi = async () => {
      try {
        const response = await getProductByID(productId);
        if (response.status === 200) {
          const data = response.data.data;
          setProduct(data);
          console.log(data)
          // Mặc định chọn biến thể đầu tiên
          if (data.variants && data.variants.length > 0) {
            setSelectedVariant(data.variants[0]);
          }
          // Mặc định ảnh chính là ảnh đầu tiên trong mảng images
          setMainImage(data.images[0]);
          setLoading(false);
        }
      } catch (error) {
        console.error("Error fetching product:", error);
      }
    };
    fetchApi();
  }, [productId]);

  const handleDelete = async () => {
    if (window.confirm("Bạn có chắc chắn muốn xoá sản phẩm này?")) {
      try {
        // const response = await deleteProductById(productId);
        // if (response.status === 200) navigate("/admin/products");
        api.success({ message: "Xoá thành công (Demo)" });
      } catch (error) {
        api.error({ message: "Xoá thất bại" });
      }
    }
  };

  if (isLoading) return <div className="p-10 text-center">Đang tải dữ liệu...</div>;
  if (!product) return <div className="p-10 text-center">Không tìm thấy sản phẩm.</div>;

  return (
    <div className="bg-gray-50 min-h-screen pb-10">
      {contextHolder}
      
      {/* Header & Breadcrumbs */}
      <div className="w-full bg-white p-4 pb-0 sticky top-0 z-10 border-b border-gray-200">
        <div className="flex justify-between items-center mb-2">
          <div className="flex items-center text-sm font-medium gap-x-1">
            <Link className="flex items-center text-blue-600" to={"/admin/products"}>
              <FiArrowLeftCircle className="mr-2" />
              Sản phẩm
            </Link>
            <MdOutlineKeyboardArrowRight className="text-gray-400 text-lg" />
            <span className="text-gray-500 truncate max-w-[200px]">{product.name}</span>
          </div>
          <div className="flex gap-2">
            <Link to={`/admin/products/edit/${productId}`} className="flex items-center gap-1 bg-blue-50 text-blue-600 px-3 py-1 rounded-md border border-blue-200 hover:bg-blue-100">
              <CiEdit size={18} /> Sửa
            </Link>
            <button onClick={handleDelete} className="flex items-center gap-1 bg-red-50 text-red-600 px-3 py-1 rounded-md border border-red-200 hover:bg-red-100">
              <IoTrashBinOutline size={18} /> Xoá
            </button>
          </div>
        </div>
        <div className="w-fit px-4 py-2 mt-1 border-b-2 border-orange-500 font-bold text-orange-600">
          Chi tiết sản phẩm
        </div>
      </div>

      <div className="max-w-6xl mx-auto p-4 grid grid-cols-1 md:grid-cols-12 gap-6 mt-4">
        
        {/* BÊN TRÁI: Hình ảnh */}
        <div className="md:col-span-5 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
          <div className="aspect-square overflow-hidden rounded-lg border border-gray-100 mb-4">
            <img src={mainImage} alt={product.name} className="w-full h-full object-contain hover:scale-105 transition-transform" />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {product.images.map((img, index) => (
              <img 
                key={index} 
                src={img} 
                onClick={() => setMainImage(img)}
                className={`w-20 h-20 object-cover rounded-md cursor-pointer border-2 ${mainImage === img ? 'border-orange-500' : 'border-transparent hover:border-gray-300'}`}
              />
            ))}
            {/* Nếu variant có ảnh riêng thì hiển thị thêm */}
            {product.variants.map((v) => v.image_url && (
                <img 
                  key={v._id} 
                  src={v.image_url} 
                  onClick={() => {setMainImage(v.image_url); setSelectedVariant(v);}}
                  className={`w-20 h-20 object-cover rounded-md cursor-pointer border-2 shadow-sm ${mainImage === v.image_url ? 'border-orange-500' : 'border-transparent'}`}
                />
            ))}
          </div>
        </div>

        {/* BÊN PHẢI: Thông tin bán hàng */}
        <div className="md:col-span-7 space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <div className="flex items-center gap-2 mb-2">
              <Tag color="blue">{product.specifications?.brand}</Tag>
              <span className="text-gray-400 text-sm">SKU: {selectedVariant?.sku}</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-800 mb-2">{product.name}</h1>
            
            {/* Rating */}
            <div className="flex items-center gap-4 mb-4 pb-4 border-b border-gray-50">
              <div className="flex items-center text-orange-500 font-bold">
                <span className="mr-1">{product.rating_summary?.average_rating}</span>
                <MdStar />
              </div>
              <div className="text-gray-400">|</div>
              <div className="text-gray-600 underline cursor-pointer">{product.rating_summary?.total_reviews} Đánh giá</div>
              <div className="ml-auto">
                {product.isActive ? <Tag color="green">Đang kinh doanh</Tag> : <Tag color="red">Ngừng kinh doanh</Tag>}
              </div>
            </div>

            {/* Price Area */}
            <div className="bg-gray-50 p-4 rounded-lg flex items-baseline gap-4 mb-6">
              <span className="text-3xl font-bold text-red-600">
                {selectedVariant?.price.toLocaleString()}đ
              </span>
              {selectedVariant?.compare_at_price > selectedVariant?.price && (
                <span className="text-gray-400 line-through text-lg">
                  {selectedVariant?.compare_at_price.toLocaleString()}đ
                </span>
              )}
              {selectedVariant?.compare_at_price > selectedVariant?.price && (
                <Tag color="red">-{Math.round((1 - selectedVariant.price/selectedVariant.compare_at_price)*100)}%</Tag>
              )}
            </div>

            {/* Variants Selector */}
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-3">Lựa chọn (Dung tích/Loại):</label>
              <div className="flex flex-wrap gap-3">
                {product.variants.map((v) => (
                  <button
                    key={v._id}
                    onClick={() => setSelectedVariant(v)}
                    className={`px-4 py-2 rounded-md border-2 transition-all ${
                      selectedVariant?._id === v._id 
                      ? 'border-orange-500 bg-orange-50 text-orange-600 shadow-sm' 
                      : 'border-gray-200 text-gray-600 hover:border-gray-400'
                    }`}
                  >
                    <div className="text-sm font-bold">{v.attributes?.volume || v.attributes?.color || "Tiêu chuẩn"}</div>
                    <div className="text-xs opacity-70">{v.price.toLocaleString()}đ</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center gap-2 text-gray-600">
                    <FiPackage className="text-blue-500" /> Kho hàng: <span className="font-bold text-gray-800">{selectedVariant?.stock_quantity}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                    <FiShield className="text-green-500" /> Xuất xứ: <span className="font-bold text-gray-800">{product.specifications?.made_in}</span>
                </div>
            </div>
          </div>

          {/* Thông số kỹ thuật */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                <span className="w-1 h-5 bg-orange-500 rounded-full"></span> Thông số sản phẩm
            </h3>
            <div className="space-y-3">
              {[
                { label: "Thương hiệu", value: product.specifications?.brand },
                { label: "Xuất xứ thương hiệu", value: product.specifications?.brand_origin },
                { label: "Nơi sản xuất", value: product.specifications?.made_in },
                { label: "Loại da phù hợp", value: product.specifications?.skin_type?.join(", ") },
                { label: "Bao bì", value: selectedVariant?.attributes?.package_type }
              ].map((item, i) => (
                <div key={i} className="flex border-b border-gray-50 pb-2">
                  <span className="w-40 text-gray-500">{item.label}</span>
                  <span className="font-medium text-gray-800">{item.value || "Đang cập nhật"}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* PHẦN DƯỚI: Chi tiết mô tả */}
        <div className="md:col-span-12 space-y-6">
           <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
              <div className="border-b border-gray-100 mb-6 flex gap-8">
                  <button className="pb-4 border-b-2 border-orange-500 font-bold text-gray-800">Mô tả sản phẩm</button>
                  <button className="pb-4 text-gray-400 hover:text-gray-600">Cách sử dụng</button>
                  <button className="pb-4 text-gray-400 hover:text-gray-600">Thành phần</button>
              </div>
              
              <div className="prose prose-orange max-w-none">
                  <h4 className="text-lg font-bold mb-2">Giới thiệu</h4>
                  <p className="text-gray-700 leading-relaxed mb-6">{product.description}</p>
                  
                  <h4 className="text-lg font-bold mb-2">Hướng dẫn sử dụng</h4>
                  <p className="text-gray-700 leading-relaxed mb-6 bg-blue-50 p-4 rounded-lg">{product.how_to_use}</p>
                  
                  <h4 className="text-lg font-bold mb-2">Thành phần chi tiết</h4>
                  <p className="text-gray-500 italic text-sm">{product.ingredients}</p>
              </div>
           </div>
        </div>

      </div>
    </div>
  );
}

export default ProductDetail;