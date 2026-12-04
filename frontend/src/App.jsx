
import { useEffect, useMemo, useState } from 'react'
import {
  GraduationCap, LayoutDashboard, Users, UserPlus,
  Search, Pencil, Trash2, X, BookOpen, Mail, Phone,
  Menu, RefreshCw, Plus, CheckCircle2, AlertCircle,
  Moon, Sun, ArrowUpRight, Sparkles, CalendarDays,
  ChevronRight, ShieldCheck, MoreHorizontal, Database,
  Home, Settings
} from 'lucide-react'

const API_URL = 'https://studenthub-backend-4yl4.onrender.com'

const emptyForm = {
  name: '',
  email: '',
  phone: '',
  course: ''
}

export default function App() {
  const [students, setStudents] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [mobileMenu, setMobileMenu] = useState(false)
  const [activeNav, setActiveNav] = useState('dashboard')
  const [backendStatus, setBackendStatus] = useState('checking')
  const [showProfile, setShowProfile] = useState(false)

  // LOAD SAVED THEME
  const [darkMode, setDarkMode] = useState(() => {
    try {
      return localStorage.getItem('studenthub-theme') === 'dark'
    } catch {
      return false
    }
  })

  // SAVE THEME WHENEVER IT CHANGES
  useEffect(() => {
    localStorage.setItem(
      'studenthub-theme',
      darkMode ? 'dark' : 'light'
    )
  }, [darkMode])

  // FETCH STUDENTS
  const fetchStudents = async () => {
    try {
      setLoading(true)

      const response = await fetch(`${API_URL}/students/`)

      if (!response.ok) {
        throw new Error('Unable to load student records')
      }

      const data = await response.json()
      setStudents(data)
      setError('')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  // DATABASE STATUS
  const checkSystemStatus = async () => {
    setBackendStatus('checking')

    try {
      const response = await fetch(`${API_URL}/test-db`)

      if (!response.ok) throw new Error('Connection failed')

      const data = await response.json()

      setBackendStatus(
        data.status === 'success' ? 'connected' : 'error'
      )
    } catch {
      setBackendStatus('error')
    }
  }

  useEffect(() => {
    fetchStudents()
    checkSystemStatus()
  }, [])

  // SEARCH
  const filteredStudents = useMemo(() => {
    const query = search.toLowerCase().trim()

    return students.filter(student =>
      student.name.toLowerCase().includes(query) ||
      student.email.toLowerCase().includes(query) ||
      student.course.toLowerCase().includes(query) ||
      String(student.id).includes(query)
    )
  }, [students, search])

  const courseCount = new Set(
    students.map(s => s.course.trim().toLowerCase())
  ).size

  // OPEN ADD FORM
  const openAddForm = () => {
    setForm(emptyForm)
    setEditingId(null)
    setError('')
    setSuccess('')
    setActiveNav('add')
    setShowForm(true)
    setMobileMenu(false)
    setShowProfile(false)
  }

  // OPEN EDIT FORM
  const openEditForm = (student) => {
    setForm({
      name: student.name || '',
      email: student.email || '',
      phone: student.phone || '',
      course: student.course || ''
    })

    setEditingId(student.id)
    setError('')
    setSuccess('')
    setActiveNav('students')
    setShowForm(true)
  }

  // CLOSE FORM
  const closeForm = () => {
    if (saving) return

    setShowForm(false)
    setEditingId(null)
    setForm(emptyForm)
    setError('')
  }

  // NAVIGATION
  const navigateTo = (section) => {
    setMobileMenu(false)
    setShowProfile(false)

    if (section === 'add') {
      openAddForm()
      return
    }

    setActiveNav(section)

    if (section === 'dashboard') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    if (section === 'students') {
      setTimeout(() => {
        document.getElementById('student-records')
          ?.scrollIntoView({ behavior: 'smooth' })
      }, 100)
    }
  }

  // INPUT CHANGE
  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value
    })
  }

  // ADD / UPDATE
  const handleSubmit = async (event) => {
    event.preventDefault()

    try {
      setSaving(true)
      setError('')
      setSuccess('')

      const isEditing = editingId !== null

      const response = await fetch(
        isEditing
          ? `${API_URL}/students/${editingId}`
          : `${API_URL}/students/`,
        {
          method: isEditing ? 'PUT' : 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(form)
        }
      )

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.detail || 'Unable to save student')
      }

      setShowForm(false)
      setEditingId(null)
      setForm(emptyForm)

      setSuccess(
        isEditing
          ? 'Student updated successfully!'
          : 'Student registered successfully!'
      )

      await fetchStudents()

    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  // DELETE
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this student?')) {
      return
    }

    try {
      const response = await fetch(`${API_URL}/students/${id}`, {
        method: 'DELETE'
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.detail || 'Delete failed')
      }

      setSuccess('Student deleted successfully!')
      setError('')
      await fetchStudents()

    } catch (err) {
      setError(err.message)
    }
  }

  // THEME CLASS HELPER
  const page = darkMode ? 'dark' : 'light'

  const surface = darkMode
    ? 'bg-[#18243c] border-[#2a3955] text-slate-100'
    : 'bg-white border-slate-200 text-slate-800'

  const muted = darkMode
    ? 'text-slate-400'
    : 'text-slate-500'

  const inputStyle = darkMode
    ? 'bg-[#111c32] border-[#34435e] text-white placeholder:text-slate-500 focus:border-blue-500'
    : 'bg-slate-50 border-slate-200 text-slate-800 placeholder:text-slate-400 focus:border-blue-400'

  const tableHeader = darkMode
    ? 'bg-[#202e49] text-slate-400 border-[#2a3955]'
    : 'bg-slate-50 text-slate-500 border-slate-100'

  const divider = darkMode
    ? 'border-[#2a3955]'
    : 'border-slate-100'

  return (
    <div
      data-theme={page}
      className={`min-h-screen transition-colors duration-300 ${
        darkMode
          ? 'bg-[#0d172b] text-slate-100'
          : 'bg-[#f5f7fc] text-slate-800'
      }`}
    >

      {/* GLOBAL THEME STYLES */}
      <style>{`
        * {
          transition-property: background-color, border-color, color, box-shadow;
          transition-duration: 200ms;
        }

        [data-theme="dark"] .form-field {
          background: #111c32;
          border-color: #34435e;
          color: #f8fafc;
        }

        [data-theme="dark"] .form-field::placeholder {
          color: #718096;
        }

        [data-theme="dark"] .form-field:focus {
          border-color: #3b82f6;
          background: #15223b;
        }

        [data-theme="light"] .form-field {
          background: #f8fafc;
          border-color: #dbe3ef;
          color: #1e293b;
        }

        [data-theme="light"] .form-field:focus {
          border-color: #3b82f6;
          background: white;
        }

        .form-field {
          width: 100%;
          border: 1px solid;
          border-radius: 12px;
          padding: 13px 15px;
          font-size: 14px;
          outline: none;
          transition: all 0.2s;
        }

        .form-field:focus {
          box-shadow: 0 0 0 4px rgba(59,130,246,0.12);
        }

        [data-theme="dark"] .student-row:hover {
          background: #202e49;
        }

        [data-theme="light"] .student-row:hover {
          background: #eff6ff;
        }

        [data-theme="dark"] .modal-backdrop {
          background: rgba(0,0,0,0.75);
        }

        [data-theme="light"] .modal-backdrop {
          background: rgba(15,23,42,0.55);
        }

        ::-webkit-scrollbar {
          width: 7px;
          height: 7px;
        }

        ::-webkit-scrollbar-thumb {
          background: #64748b66;
          border-radius: 20px;
        }
      `}</style>

      {/* MOBILE OVERLAY */}
      {mobileMenu && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileMenu(false)}
        />
      )}

      {/* SIDEBAR - SAME NAVY IN BOTH THEMES */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 flex w-[270px] flex-col
        bg-[#101a35] px-6 py-7 text-white
        transition-transform duration-300
        lg:translate-x-0
        ${mobileMenu ? 'translate-x-0' : '-translate-x-full'}
      `}>

        <div className="mb-12 flex items-center gap-3">

          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-400 to-indigo-600 shadow-lg">
            <GraduationCap size={27} />
          </div>

          <div>
            <h1 className="text-xl font-bold">StudentHub</h1>
            <p className="text-xs text-slate-400">Management System</p>
          </div>

          <button
            onClick={() => setMobileMenu(false)}
            className="ml-auto lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        <p className="mb-4 px-3 text-[10px] font-bold uppercase tracking-[2px] text-slate-500">
          Workspace
        </p>

        <nav className="space-y-2">

          <button
            onClick={() => navigateTo('dashboard')}
            className={`flex w-full items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-semibold ${
              activeNav === 'dashboard'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'text-slate-300 hover:bg-white/10'
            }`}
          >
            <LayoutDashboard size={19} />
            Dashboard
            {activeNav === 'dashboard' &&
              <ChevronRight size={16} className="ml-auto" />}
          </button>

          <button
            onClick={() => navigateTo('students')}
            className={`flex w-full items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-medium ${
              activeNav === 'students'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'text-slate-300 hover:bg-white/10'
            }`}
          >
            <Users size={19} />
            Students
            {activeNav === 'students' &&
              <ChevronRight size={16} className="ml-auto" />}
          </button>

          <button
            onClick={openAddForm}
            className={`flex w-full items-center gap-3 rounded-xl px-4 py-3.5 text-sm font-medium ${
              activeNav === 'add'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'text-slate-300 hover:bg-white/10'
            }`}
          >
            <UserPlus size={19} />
            Add Student
            {activeNav === 'add' &&
              <ChevronRight size={16} className="ml-auto" />}
          </button>

        </nav>

        {/* SYSTEM STATUS */}
        <div className="mt-auto">

          <button
            onClick={checkSystemStatus}
            className="mb-5 w-full rounded-2xl border border-white/10 bg-white/[0.05] p-4 text-left hover:bg-white/10"
          >
            <div className="mb-3 flex items-center gap-2 text-blue-300">
              <ShieldCheck size={17} />
              <span className="text-xs font-semibold">System Status</span>
              <RefreshCw size={13} className="ml-auto" />
            </div>

            <p className="text-xs text-slate-400">
              PostgreSQL database connection
            </p>

            <div className="mt-3 flex items-center gap-2 text-xs">
              <span className={`h-2 w-2 rounded-full ${
                backendStatus === 'connected'
                  ? 'bg-emerald-400'
                  : backendStatus === 'error'
                    ? 'bg-red-400'
                    : 'bg-amber-400 animate-pulse'
              }`} />

              <span className={
                backendStatus === 'connected'
                  ? 'text-emerald-400'
                  : backendStatus === 'error'
                    ? 'text-red-400'
                    : 'text-amber-400'
              }>
                {backendStatus === 'connected'
                  ? 'Database Connected'
                  : backendStatus === 'error'
                    ? 'Connection Error'
                    : 'Checking connection...'}
              </span>
            </div>

            <p className="mt-3 text-[10px] text-slate-500">
              Click to check again
            </p>
          </button>

          {/* ADMIN PROFILE */}
          <div className="relative border-t border-white/10 pt-5">

            <button
              onClick={() => setShowProfile(!showProfile)}
              className="flex w-full items-center gap-3 rounded-xl p-2 text-left hover:bg-white/5"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-500/20 font-bold text-indigo-200">
                A
              </div>

              <div className="flex-1">
                <p className="text-sm font-semibold">Administrator</p>
                <p className="text-xs text-slate-400">Management portal</p>
              </div>

              <MoreHorizontal size={20} />
            </button>

            {showProfile && (
              <div className="mt-3 rounded-xl border border-white/10 bg-slate-800 p-4">
                <p className="text-sm font-semibold">Administrator</p>
                <p className="mt-2 text-xs text-slate-400">
                  Student Management System
                </p>
                <button
                  onClick={() => setShowProfile(false)}
                  className="mt-4 text-xs font-semibold text-blue-300"
                >
                  Close profile
                </button>
              </div>
            )}

          </div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="min-h-screen lg:ml-[270px]">

        {/* TOP HEADER */}
        <header className={`sticky top-0 z-20 border-b px-5 py-5 backdrop-blur-xl md:px-9 ${
          darkMode
            ? 'bg-[#111d33]/95 border-[#263651]'
            : 'bg-white/90 border-slate-200/70'
        }`}>

          <div className="flex items-center justify-between gap-4">

            <div className="flex items-center gap-3">

              <button
                onClick={() => setMobileMenu(true)}
                className={`rounded-xl border p-2.5 lg:hidden ${surface}`}
              >
                <Menu size={20} />
              </button>

              <div>
                <div className={`flex items-center gap-2 text-xs ${muted}`}>
                  <Home size={13} />
                  Workspace
                  <ChevronRight size={13} />
                  <span className="text-blue-500">
                    {activeNav === 'dashboard'
                      ? 'Dashboard'
                      : activeNav === 'students'
                        ? 'Students'
                        : 'Add Student'}
                  </span>
                </div>

                <h2 className="mt-1 text-xl font-bold md:text-2xl">
                  {activeNav === 'dashboard'
                    ? 'Overview'
                    : activeNav === 'students'
                      ? 'Student Directory'
                      : 'Register Student'}
                </h2>
              </div>
            </div>

            <div className="flex items-center gap-2">

              {/* DARK MODE TOGGLE */}
              <button
                onClick={() => setDarkMode(!darkMode)}
                title={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                aria-label={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                className={`group flex h-11 items-center gap-2 rounded-xl border px-3.5 text-sm font-semibold shadow-sm transition hover:-translate-y-0.5 ${
                  darkMode
                    ? 'border-amber-400/30 bg-amber-400/10 text-amber-300 hover:bg-amber-400/20'
                    : 'border-indigo-100 bg-indigo-50 text-indigo-700 hover:bg-indigo-100'
                }`}
              >
                {darkMode
                  ? <Sun size={19} />
                  : <Moon size={19} />}

                <span className="hidden sm:inline">
                  {darkMode ? 'Light Mode' : 'Dark Mode'}
                </span>
              </button>

              {/* REFRESH */}
              <button
                onClick={() => {
                  fetchStudents()
                  checkSystemStatus()
                }}
                disabled={loading}
                className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold shadow-sm hover:border-blue-400 disabled:opacity-50 ${surface}`}
              >
                <RefreshCw
                  size={16}
                  className={loading ? 'animate-spin' : ''}
                />
                <span className="hidden sm:inline">Refresh data</span>
              </button>

            </div>
          </div>
        </header>

        <div className="mx-auto max-w-[1500px] space-y-7 px-5 py-8 md:px-9 md:py-9">

          {/* ALERTS */}
          {error && (
            <div className="flex items-center gap-3 rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-700">
              <AlertCircle size={19} />
              {error}
              <button onClick={() => setError('')} className="ml-auto">
                <X size={17} />
              </button>
            </div>
          )}

          {success && (
            <div className="flex items-center gap-3 rounded-xl border border-emerald-300 bg-emerald-50 p-4 text-sm text-emerald-700">
              <CheckCircle2 size={19} />
              {success}
              <button onClick={() => setSuccess('')} className="ml-auto">
                <X size={17} />
              </button>
            </div>
          )}

          {/* WELCOME BANNER */}
          <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#172d5b] via-[#244b91] to-[#386ce1] p-7 text-white shadow-xl md:p-9">

            <div className="pointer-events-none absolute -right-10 -top-24 h-72 w-72 rounded-full border-[35px] border-white/[0.07]" />

            <div className="relative z-10 max-w-xl">

              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs">
                <Sparkles size={14} />
                Student administration workspace
              </div>

              <h2 className="text-2xl font-bold md:text-3xl">
                Welcome back, Administrator!
              </h2>

              <p className="mt-3 text-sm leading-6 text-blue-100">
                Manage student information, maintain accurate records and keep everything organized in one place.
              </p>

              <button
                onClick={openAddForm}
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-blue-700 shadow-lg hover:-translate-y-0.5"
              >
                <Plus size={18} />
                Register a student
              </button>

            </div>

            <div className="absolute right-10 top-1/2 hidden -translate-y-1/2 lg:block">
              <div className="flex h-36 w-36 items-center justify-center rounded-full border border-white/20 bg-white/10">
                <GraduationCap size={76} strokeWidth={1.2} />
              </div>
            </div>

          </section>

          {/* STATISTICS */}
          <section>

            <div className="mb-4">
              <h3 className="font-bold">At a glance</h3>
              <p className={`mt-1 text-xs ${muted}`}>
                A quick overview of your student records
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">

              <div className={`rounded-2xl border p-6 shadow-sm ${surface}`}>
                <div className="flex items-start justify-between">
                  <div>
                    <p className={`text-sm ${muted}`}>Total Students</p>
                    <h3 className="mt-3 text-4xl font-bold">
                      {loading ? '—' : students.length}
                    </h3>
                    <p className="mt-3 flex items-center gap-1 text-xs text-blue-500">
                      <ArrowUpRight size={14} />
                      Registered student records
                    </p>
                  </div>
                  <div className="rounded-2xl bg-blue-500/10 p-3.5 text-blue-500">
                    <Users size={25} />
                  </div>
                </div>
              </div>

              <div className={`rounded-2xl border p-6 shadow-sm ${surface}`}>
                <div className="flex items-start justify-between">
                  <div>
                    <p className={`text-sm ${muted}`}>Courses Represented</p>
                    <h3 className="mt-3 text-4xl font-bold">
                      {loading ? '—' : courseCount}
                    </h3>
                    <p className="mt-3 flex items-center gap-1 text-xs text-violet-500">
                      <BookOpen size={14} />
                      Unique courses in records
                    </p>
                  </div>
                  <div className="rounded-2xl bg-violet-500/10 p-3.5 text-violet-500">
                    <BookOpen size={25} />
                  </div>
                </div>
              </div>

              <div className={`rounded-2xl border p-6 shadow-sm sm:col-span-2 xl:col-span-1 ${surface}`}>
                <div className="flex items-start justify-between">
                  <div>
                    <p className={`text-sm ${muted}`}>Database Records</p>
                    <h3 className="mt-3 text-4xl font-bold">
                      {loading ? '—' : students.length}
                    </h3>
                    <p className="mt-3 flex items-center gap-1 text-xs text-emerald-500">
                      <CheckCircle2 size={14} />
                      Records retrieved from API
                    </p>
                  </div>
                  <div className="rounded-2xl bg-emerald-500/10 p-3.5 text-emerald-500">
                    <Database size={25} />
                  </div>
                </div>
              </div>

            </div>
          </section>

          {/* STUDENT DIRECTORY */}
          <section
            id="student-records"
            className={`overflow-hidden rounded-2xl border shadow-sm ${surface}`}
          >

            <div className={`flex flex-wrap items-center justify-between gap-4 border-b px-6 py-6 md:px-7 ${divider}`}>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-lg font-bold">Student Directory</h3>
                  <span className="rounded-full bg-blue-500/10 px-2.5 py-1 text-xs font-bold text-blue-500">
                    {students.length}
                  </span>
                </div>
                <p className={`mt-1 text-xs ${muted}`}>
                  View and manage all registered students.
                </p>
              </div>

              <button
                onClick={openAddForm}
                className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-bold text-white shadow-md hover:bg-blue-700"
              >
                <Plus size={18} />
                Add Student
              </button>
            </div>

            {/* SEARCH */}
            <div className={`flex flex-wrap items-center justify-between gap-4 border-b px-6 py-5 ${divider}`}>
              <div className="relative w-full max-w-md">
                <Search
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                />
                <input
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search name, email, course or ID..."
                  className={`w-full rounded-xl border py-3 pl-11 pr-4 text-sm outline-none focus:ring-4 focus:ring-blue-500/10 ${inputStyle}`}
                />
              </div>

              <div className={`flex items-center gap-2 text-xs ${muted}`}>
                <CalendarDays size={15} />
                Live student records
              </div>
            </div>

            {/* TABLE */}
            <div className="overflow-x-auto">

              <table className="w-full min-w-[780px] text-left">

                <thead>
                  <tr className={`border-b text-[10px] font-bold uppercase tracking-wider ${tableHeader}`}>
                    <th className="px-7 py-4">Student</th>
                    <th className="px-5 py-4">Contact</th>
                    <th className="px-5 py-4">Phone</th>
                    <th className="px-5 py-4">Course</th>
                    <th className="px-7 py-4 text-right">Actions</th>
                  </tr>
                </thead>

                <tbody className={`divide-y ${divider}`}>

                  {loading ? (
                    <tr>
                      <td colSpan="5" className={`py-16 text-center text-sm ${muted}`}>
                        Loading student records...
                      </td>
                    </tr>
                  ) : filteredStudents.length === 0 ? (
                    <tr>
                      <td colSpan="5" className="py-16 text-center">
                        <div className="mx-auto flex max-w-xs flex-col items-center">
                          <div className="mb-4 rounded-2xl bg-blue-500/10 p-4 text-blue-400">
                            <Users size={30} />
                          </div>

                          <p className="font-bold">
                            {search ? 'No matching students' : 'No student records yet'}
                          </p>

                          <p className={`mt-2 text-xs ${muted}`}>
                            {search
                              ? 'Try another search.'
                              : 'Add your first student to get started.'}
                          </p>

                          {!search && (
                            <button
                              onClick={openAddForm}
                              className="mt-4 text-sm font-bold text-blue-500 hover:underline"
                            >
                              Register a student
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ) : (
                    filteredStudents.map(student => (
                      <tr key={student.id} className="student-row">

                        <td className="px-7 py-5">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-sm font-bold text-blue-500">
                              {student.name.charAt(0).toUpperCase()}
                            </div>
                            <div>
                              <p className="text-sm font-bold">
                                {student.name}
                              </p>
                              <p className={`mt-1 text-[11px] ${muted}`}>
                                Student ID: #{String(student.id).padStart(3, '0')}
                              </p>
                            </div>
                          </div>
                        </td>

                        <td className="px-5 py-5">
                          <div className={`flex items-center gap-2 text-sm ${muted}`}>
                            <Mail size={15} />
                            {student.email}
                          </div>
                        </td>

                        <td className="px-5 py-5">
                          <div className={`flex items-center gap-2 text-sm ${muted}`}>
                            <Phone size={14} />
                            {student.phone || '—'}
                          </div>
                        </td>

                        <td className="px-5 py-5">
                          <span className="rounded-lg border border-indigo-500/20 bg-indigo-500/10 px-3 py-1.5 text-xs font-semibold text-indigo-400">
                            {student.course}
                          </span>
                        </td>

                        <td className="px-7 py-5">
                          <div className="flex justify-end gap-2">

                            <button
                              onClick={() => openEditForm(student)}
                              title="Edit student"
                              className="rounded-lg border border-blue-500/20 p-2.5 text-blue-500 hover:bg-blue-500/10"
                            >
                              <Pencil size={16} />
                            </button>

                            <button
                              onClick={() => handleDelete(student.id)}
                              title="Delete student"
                              className="rounded-lg border border-red-500/20 p-2.5 text-red-500 hover:bg-red-500/10"
                            >
                              <Trash2 size={16} />
                            </button>

                          </div>
                        </td>

                      </tr>
                    ))
                  )}

                </tbody>
              </table>
            </div>

            {/* TABLE FOOTER */}
            <div className={`flex flex-wrap items-center justify-between gap-3 border-t px-6 py-4 text-xs ${divider} ${darkMode ? 'bg-[#111c32]' : 'bg-slate-50/60'}`}>
              <span className={muted}>
                Showing <strong>{filteredStudents.length}</strong> of <strong>{students.length}</strong> students
              </span>

              <span className="flex items-center gap-1.5 text-emerald-500">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Connected to student records API
              </span>
            </div>

          </section>

          {/* FOOTER */}
          <footer className={`flex flex-wrap justify-between gap-2 pb-3 text-xs ${muted}`}>
            <span>© 2026 StudentHub. Student Management System.</span>
            <span className="flex items-center gap-1.5">
              <Sparkles size={13} />
              Built with React, FastAPI & PostgreSQL
            </span>
          </footer>

        </div>
      </main>

      {/* REGISTRATION / EDIT MODAL */}
      {showForm && (
        <div
          className="modal-backdrop fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto p-4 backdrop-blur-sm"
          onMouseDown={e => {
            if (e.target === e.currentTarget) closeForm()
          }}
        >

          <div
            className={`my-auto w-full max-w-2xl overflow-hidden rounded-3xl border shadow-2xl ${surface}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="student-modal-title"
          >

            {/* MODAL HEADER */}
            <div className={`flex items-center justify-between border-b px-6 py-5 md:px-8 ${divider} ${darkMode ? 'bg-[#202e49]' : 'bg-slate-50/70'}`}>

              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-blue-500/10 p-3 text-blue-500">
                  {editingId
                    ? <Pencil size={21} />
                    : <UserPlus size={21} />}
                </div>

                <div>
                  <h3 id="student-modal-title" className="text-lg font-bold">
                    {editingId ? 'Update Student' : 'Register New Student'}
                  </h3>
                  <p className={`mt-1 text-xs ${muted}`}>
                    {editingId
                      ? 'Update the existing student information.'
                      : 'Enter the details to create a student record.'}
                  </p>
                </div>
              </div>

              <button
                onClick={closeForm}
                disabled={saving}
                className={`rounded-xl p-2 ${muted} hover:bg-slate-500/10`}
              >
                <X size={21} />
              </button>

            </div>

            {/* MODAL FORM */}
            <form onSubmit={handleSubmit} className="p-6 md:p-8">

              {error && (
                <div className="mb-5 flex items-center gap-2 rounded-xl border border-red-400/30 bg-red-500/10 p-3 text-sm text-red-500">
                  <AlertCircle size={17} />
                  {error}
                </div>
              )}

              <div className="mb-6 grid gap-5 md:grid-cols-2">

                <div>
                  <label className={`mb-2 block text-xs font-bold ${muted}`}>
                    FULL NAME *
                  </label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter full name"
                    required
                    maxLength={100}
                    autoFocus
                    className="form-field"
                  />
                </div>

                <div>
                  <label className={`mb-2 block text-xs font-bold ${muted}`}>
                    EMAIL ADDRESS *
                  </label>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="student@example.com"
                    required
                    maxLength={150}
                    className="form-field"
                  />
                </div>

                <div>
                  <label className={`mb-2 block text-xs font-bold ${muted}`}>
                    PHONE NUMBER
                  </label>
                  <input
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                    maxLength={15}
                    className="form-field"
                  />
                </div>

                <div>
                  <label className={`mb-2 block text-xs font-bold ${muted}`}>
                    COURSE *
                  </label>
                  <input
                    name="course"
                    value={form.course}
                    onChange={handleChange}
                    placeholder="Enter course name"
                    required
                    maxLength={100}
                    className="form-field"
                  />
                </div>

              </div>

              {/* MODAL FOOTER */}
              <div className={`flex flex-wrap justify-end gap-3 border-t pt-6 ${divider}`}>

                <button
                  type="button"
                  onClick={closeForm}
                  disabled={saving}
                  className={`rounded-xl border px-5 py-3 text-sm font-semibold ${darkMode ? 'border-[#34435e] text-slate-300 hover:bg-white/5' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}`}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-bold text-white shadow-lg hover:bg-blue-700 disabled:opacity-50"
                >
                  {saving
                    ? 'Saving...'
                    : editingId
                      ? 'Update Student'
                      : 'Register Student'}

                  {!saving && <CheckCircle2 size={17} />}
                </button>

              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  )
}
