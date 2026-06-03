
import { Outlet } from "react-router-dom";

function Content() {
  return (
    <div className="fixed top-16 left-72 right-0 bottom-0 overflow-auto bg-gray-200">
      <Outlet />
    </div>
  )
}

export default Content
