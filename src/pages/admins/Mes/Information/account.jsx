
function Account ({account}) {
  return (
    <div className="p-4">
        <div className="p-2 bg-white rounded-md">
          <table className="w-full">
            <thead className="text-left">
              <tr className="bg-gray-200">
                <th className="p-2"><input type="checkbox" /></th>
                <th className="p-2 font-medium">Tài khoản</th>
                <th className="p-2 font-medium">Password</th>
                <th className="p-2 font-medium">Quyền</th>
                <th className="p-2 font-medium">Trạng thái</th>
              </tr>
            </thead>
            <tbody>
              <tr className="hover:bg-orange-200">
                <td className="p-2">
                  <input type="checkbox" />
                </td>
                <td className="p-2">
                  <div>{account.username}</div>
                </td>
                <td className="p-2">
                  <div>********</div>
                </td>
                <td className="p-2">
                  <div>{account.roleId.name}</div>
                </td>
                <td className="p-2">
                    <div>{account.isActive ? "Hoạt động" : "Ngừng hoạt động"}</div>
                  </td>
              </tr>
              <tr>
                <td colSpan={7} className="p-4 border-t"></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
  )
}
export default Account