export default function EmployeeTable({ employees, onEdit, onDelete }) {
  return (
    <div className="rounded-2xl bg-white p-6 shadow-lg shadow-slate-200/80">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">Employees</h2>
          <p className="text-sm text-slate-500">{employees.length} records</p>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="border-b border-slate-200 text-slate-500">
            <tr>
              <th className="pb-3 font-medium">Name</th>
              <th className="pb-3 font-medium">Email</th>
              <th className="pb-3 font-medium">Department</th>
              <th className="pb-3 font-medium">Designation</th>
              <th className="pb-3 font-medium">Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map((employee) => (
              <tr key={employee.id} className="border-b border-slate-100">
                <td className="py-4 font-medium text-slate-800">{employee.name}</td>
                <td className="py-4 text-slate-600">{employee.email}</td>
                <td className="py-4 text-slate-600">{employee.department}</td>
                <td className="py-4 text-slate-600">{employee.designation}</td>
                <td className="py-4">
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => onEdit(employee)}
                      className="rounded-lg bg-slate-100 px-3 py-2 font-medium text-slate-700"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(employee.id)}
                      className="rounded-lg bg-red-50 px-3 py-2 font-medium text-red-600"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {employees.length === 0 ? (
              <tr>
                <td colSpan="5" className="py-8 text-center text-slate-500">
                  No employees added yet.
                </td>
              </tr>
            ) : null}
          </tbody>
        </table>
      </div>
    </div>
  );
}
