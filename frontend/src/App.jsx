import { useEffect, useState } from "react";
import { api } from "./api";
import AttendanceForm from "./components/AttendanceForm";
import AttendanceTable from "./components/AttendanceTable";
import EmployeeForm from "./components/EmployeeForm";
import EmployeeTable from "./components/EmployeeTable";

export default function App() {
  const [employees, setEmployees] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [employeeBusy, setEmployeeBusy] = useState(false);
  const [attendanceBusy, setAttendanceBusy] = useState(false);
  const [error, setError] = useState("");

  async function loadData() {
    try {
      setError("");
      const [employeeData, attendanceData] = await Promise.all([
        api.getEmployees(),
        api.getAttendance(),
      ]);
      setEmployees(employeeData);
      setAttendance(attendanceData);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  async function handleEmployeeSubmit(payload) {
    try {
      setEmployeeBusy(true);
      setError("");
      if (selectedEmployee) {
        await api.updateEmployee(selectedEmployee.id, payload);
      } else {
        await api.createEmployee(payload);
      }
      setSelectedEmployee(null);
      await loadData();
    } catch (err) {
      setError(err.message);
    } finally {
      setEmployeeBusy(false);
    }
  }

  async function handleDeleteEmployee(id) {
    try {
      setError("");
      await api.deleteEmployee(id);
      if (selectedEmployee?.id === id) {
        setSelectedEmployee(null);
      }
      await loadData();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleAttendanceSubmit(payload) {
    try {
      setAttendanceBusy(true);
      setError("");
      await api.markAttendance(payload);
      await loadData();
    } catch (err) {
      setError(err.message);
    } finally {
      setAttendanceBusy(false);
    }
  }

  return (
    <div className="min-h-screen px-4 py-10 text-slate-900 md:px-8">
      <div className="mx-auto max-w-7xl">
        <section className="mb-8 rounded-[2rem] bg-slate-900 px-8 py-10 text-white shadow-2xl shadow-slate-400/20">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-brand-100">HRMS Lite</p>
          <h1 className="text-4xl font-bold md:text-5xl">Employee and attendance operations in one dashboard</h1>
          <p className="mt-4 max-w-3xl text-sm text-slate-300 md:text-base">
            Manage employee records, mark attendance daily, and review attendance history through a clean
            full-stack starter built with React, FastAPI, PostgreSQL, and SQLAlchemy.
          </p>
        </section>

        {error ? (
          <div className="mb-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        ) : null}

        <div className="grid gap-6 xl:grid-cols-[0.95fr,1.25fr]">
          <div className="space-y-6">
            <EmployeeForm
              selectedEmployee={selectedEmployee}
              onSubmit={handleEmployeeSubmit}
              onCancel={() => setSelectedEmployee(null)}
              busy={employeeBusy}
            />
            <AttendanceForm employees={employees} onSubmit={handleAttendanceSubmit} busy={attendanceBusy} />
          </div>

          <div className="space-y-6">
            <EmployeeTable
              employees={employees}
              onEdit={setSelectedEmployee}
              onDelete={handleDeleteEmployee}
            />
            <AttendanceTable records={attendance} />
          </div>
        </div>
      </div>
    </div>
  );
}
