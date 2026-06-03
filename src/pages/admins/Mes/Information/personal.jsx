
function Personal ({account}) {
  return (
    <div className="p-4">
        <div className="p-2 bg-white rounded-md">
          <table className="w-full">
            <thead className="text-left">
              <tr className="bg-gray-200">
                <th className="p-2"><input type="checkbox" /></th>
                <th className="p-2 font-medium">Name</th>
                <th className="p-2 font-medium">Email</th>
                <th className="p-2 font-medium">Phone</th>
                <th className="p-2 font-medium">Address</th>
              </tr>
            </thead>
            <tbody>
              <tr className="hover:bg-orange-200">
                <td className="p-2">
                  <input type="checkbox" />
                </td>
                <td className="p-2">
                  <div>{account.name}</div>
                </td>
                <td className="p-2">
                  <div>{account.email}</div>
                </td>
                <td className="p-2">
                  <div>{account.phone}</div>
                </td>
                <td className="p-2">
                  <div>{account.address}</div>
                </td>
                {/* <td className="p-2">
                    <div>{account.isActive ? "Hoạt động" : "Ngừng hoạt động"}</div>
                  </td> */}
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
export default Personal