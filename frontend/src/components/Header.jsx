import { Bell, Search, UserCircle } from 'lucide-react'

function Header() {
  return (
    <header className="h-20 bg-white border-b border-slate-200 px-8 flex items-center justify-between">

      <div>
        <h2 className="text-xl font-semibold text-slate-800">
          Developer Dashboard
        </h2>

        <p className="text-sm text-slate-500">
          Welcome to your DevPilot workspace.
        </p>
      </div>

      <div className="flex items-center gap-5">

        <button className="text-slate-500 hover:text-indigo-600">
          <Search size={20} />
        </button>

        <button className="text-slate-500 hover:text-indigo-600">
          <Bell size={20} />
        </button>

        <div className="flex items-center gap-2">
          <UserCircle size={30} className="text-indigo-600" />

          <span className="text-sm font-medium text-slate-700">
            Developer
          </span>
        </div>

      </div>
    </header>
  )
}

export default Header