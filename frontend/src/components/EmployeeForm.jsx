import { useEffect, useState } from "react";

const initialForm = {
  name: "",
  email: "",
  department: "",
  designation: "",
};

export default function EmployeeForm({ selectedEmployee, onSubmit, onCancel, busy }) {
  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    if (selectedEmployee) {
      setForm({
        name: selectedEmployee.name,
        email: selectedEmployee.email,
        department: selectedEmployee.department,
        designation: selectedEmployee.designation,
      });
      return;
    }
    setForm(initialForm);
  }, [selectedEmployee]);

  function handleChange(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit(form);
    if (!selectedEmployee) {
      setForm(initialForm);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl bg-white p-6 shadow-lg shadow-slate-200/80">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-slate-900">
            {selectedEmployee ? "Edit Employee" : "Add Employee"}
          </h2>
          <p className="text-sm text-slate-500">Maintain your employee directory.</p>
        </div>
        {selectedEmployee ? (
          <button type="button" onClick={onCancel} className="text-sm font-medium text-brand-700">
            Cancel
          </button>
        ) : null}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <input
          className="rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-brand-500"
          name="name"
          placeholder="Full name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          className="rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-brand-500"
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          className="rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-brand-500"
          name="department"
          placeholder="Department"
          value={form.department}
          onChange={handleChange}
          required
        />
        <input
          className="rounded-xl border border-slate-200 px-4 py-3 outline-none transition focus:border-brand-500"
          name="designation"
          placeholder="Designation"
          value={form.designation}
          onChange={handleChange}
          required
        />
      </div>

      <button
        type="submit"
        disabled={busy}
        className="mt-5 w-full rounded-xl bg-brand-500 px-4 py-3 font-semibold text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {busy ? "Saving..." : selectedEmployee ? "Update Employee" : "Create Employee"}
      </button>
    </form>
  );
}
