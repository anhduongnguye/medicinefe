import { Outlet, Link } from "react-router-dom";

function Layout() {
  return (
    <>
      {/* Header */}
      <header className="bg-orange-500 text-white shadow">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">🔥 QR Gas</h1>
          <nav className="space-x-4 text-sm sm:text-base">
            <Link to="/server/order" className="hover:underline">Xin chào Văn Giàu!</Link>
            <Link to="/" className="hover:underline">Trang chủ</Link>
            <Link to="/repair" className="hover:underline">Đăng xuất</Link>
          </nav>
        </div>
      </header>

      {/* Nội dung */}
      <main className="container mx-auto px-4 py-6">
        <Outlet />
      </main>
    </>
  );
}

export default Layout;
