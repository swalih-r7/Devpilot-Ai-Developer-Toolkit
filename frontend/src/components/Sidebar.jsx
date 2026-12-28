
import {
  LayoutDashboard,
  Code2,
  FileText,
  TestTube,
  GitBranch,
  Settings,
  Sparkles,
} from 'lucide-react'

const menuItems = [
  { name: 'Dashboard', icon: LayoutDashboard },
  { name: 'Code Analyzer', icon: Code2 },
  { name: 'README Generator', icon: FileText },
  { name: 'Test Generator', icon: TestTube },
  { name: 'GitHub Analyzer', icon: GitBranch },
]

function Sidebar() {
  return (
    <aside className="w-64 min-h-screen bg-slate-950 text-white p-5 flex flex-col">

      <div className="flex items-center gap-3 mb-10">
        <div className="bg-indigo-600 p-2 rounded-xl">
          <Sparkles size={22} />
        </div>

        <h1 className="text-xl font-bold">
          DevPilot
        </h1>
      </div>

      <p className="text-xs text-slate-500 uppercase mb-4">
        Workspace
      </p>

      <nav className="space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon

          return (
            <button
              key={item.name}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm transition ${
                item.name === 'Dashboard'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <Icon size={18} />
              {item.name}
            </button>
          )
        })}
      </nav>

      <div className="mt-auto">
        <button className="flex items-center gap-3 text-slate-400 hover:text-white px-4 py-3">
          <Settings size={18} />
          Settings
        </button>

        <p className="text-xs text-slate-600 mt-5">
          DevPilot v0.1.0
        </p>
      </div>

    </aside>
  )
}

export default Sidebar
