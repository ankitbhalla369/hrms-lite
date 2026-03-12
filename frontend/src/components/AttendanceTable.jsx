export default function AttendanceTable({ records }) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-lg shadow-slate-200/80">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">Attendance List</h2>
          <p className="text-sm text-slate-500">{records.length} records</p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-slate-200 text-slate-500">
            <tr>
              <th className="pb-3 font-medium">Date</th>
              <th className="pb-3 font-medium">Employee</th>
              <th className="pb-3 font-medium">Department</th>
              <th className="pb-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {records.map((record) => (
              <tr key={record.id} className="border-b border-slate-100">
                <td className="py-4 text-slate-600">{record.attendance_date}</td>
                <td className="py-4 font-medium text-slate-800">{record.employee.name}</td>
                <td className="py-4 text-slate-600">{record.employee.department}</td>
                <td className="py-4">
                  <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
                    {record.status}
                  </span>
                </td>
              </tr>
            ))}
            {records.length === 0 ? (
              <tr>
                <td colSpan="4" className="py-8 text-center text-slate-500">
                  No attendance records available.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}
