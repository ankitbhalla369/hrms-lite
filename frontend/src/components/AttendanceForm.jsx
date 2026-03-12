import { useMemo, useState } from "react";

export default function AttendanceForm({ employees, onSubmit, busy }) {
  const today = useMemo(() => new Date().toISOString().split("T")[0], []);
  const [form, setForm] = useState({
    employee_id: "",
    attendance_date: today,
    status: "Present",
  });

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit({
      ...form,
      employee_id: Number(form.employee_id),
    });
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl bg-white p-6 shadow-lg shadow-slate-200/80">
      <div className="mb-5">
        <h2 className="text-xl font-semibold text-slate-900">Mark Attendance</h2>
        <p className="text-sm text-slate-500">Create one attendance entry per employee per day.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <select
          className="rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-brand-500"
          name="employee_id"
          value={form.employee_id}
          onChange={handleChange}
          required
        >
          <option value="">Select employee</option>
          {employees.map((employee) => (
            <option key={employee.id} value={employee.id}>
              {employee.name}
            </option>
          ))}
        </select>

        <input
          className="rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-brand-500"
          type="date"
          name="attendance_date"
          value={form.attendance_date}
          onChange={handleChange}
          required
        />

        <select
          className="rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-brand-500"
          name="status"
          value={form.status}
          onChange={handleChange}
          required
        >
          <option value="Present">Present</option>
          <option value="Absent">Absent</option>
          <option value="Work From Home">Work From Home</option>
        </select>
      </div>

      <button
        type="submit"
        disabled={busy || employees.length === 0}
        className="mt-5 w-full rounded-xl bg-slate-900 px-4 py-3 font-semibold text-white transition hover:bg-slate-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {busy ? "Submitting..." : "Mark Attendance"}
      </button>
    </form>
  );
}
