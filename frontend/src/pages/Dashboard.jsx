import { useEffect, useState } from 'react'
import {
  Code2,
  FileText,
  TestTube,
  GitBranch,
  Activity,
  ArrowUpRight,
} from 'lucide-react'

import Sidebar from '../components/Sidebar'
import Header from '../components/Header'
import StatCard from '../components/StatCard'
import api from '../services/api'

function Dashboard() {

  const [backendStatus, setBackendStatus] = useState('Checking...')

  useEffect(() => {
    api.get('/health/')
      .then(() => {
        setBackendStatus('Connected')
      })
      .catch(() => {
        setBackendStatus('Disconnected')
      })
  }, [])

  const tools = [
    {
      name: 'Code Analyzer',
      description: 'Analyze code quality and identify potential issues.',
      icon: Code2,
    },
    {
      name: 'README Generator',
      description: 'Generate documentation for your projects.',
      icon: FileText,
    },
    {
      name: 'Test Generator',
      description: 'Generate unit test suggestions for your code.',
      icon: TestTube,
    },
    {
      name: 'GitHub Analyzer',
      description: 'Explore repository information and statistics.',
      icon: GitBranch,
    },
  ]

  return (
    <div className="flex min-h-screen bg-slate-50">

      <Sidebar />

      <main className="flex-1 min-w-0">

        <Header />

        <div className="p-8">

          {/* Welcome section */}

          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900">
              Welcome to DevPilot
            </h1>

            <p className="text-slate-500 mt-2">
              Your AI-powered workspace for smarter development.
            </p>
          </div>

          {/* Statistics */}

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

            <StatCard
              title="Tools Available"
              value="4"
              description="Developer tools planned"
              icon={Code2}
            />

            <StatCard
              title="Projects Analyzed"
              value="0"
              description="No projects analyzed yet"
              icon={GitBranch}
            />

            <StatCard
              title="Code Reviews"
              value="0"
              description="No reviews completed yet"
              icon={Activity}
            />

            <StatCard
              title="Tests Generated"
              value="0"
              description="No tests generated yet"
              icon={TestTube}
            />

          </div>

          {/* Developer tools */}

          <div className="mt-10">

            <div className="flex items-center justify-between mb-5">

              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Developer Tools
                </h2>

                <p className="text-sm text-slate-500 mt-1">
                  Explore your development workspace.
                </p>
              </div>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

              {tools.map((tool) => {
                const Icon = tool.icon

                return (
                  <div
                    key={tool.name}
                    className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-md transition"
                  >

                    <div className="flex items-center justify-between">

                      <div className="bg-indigo-50 text-indigo-600 p-3 rounded-lg">
                        <Icon size={24} />
                      </div>

                      <ArrowUpRight
                        size={20}
                        className="text-slate-400"
                      />

                    </div>

                    <h3 className="text-lg font-semibold text-slate-800 mt-5">
                      {tool.name}
                    </h3>

                    <p className="text-sm text-slate-500 mt-2">
                      {tool.description}
                    </p>

                    <span className="inline-block mt-5 text-xs font-medium bg-amber-50 text-amber-700 px-3 py-1 rounded-full">
                      Coming soon
                    </span>

                  </div>
                )
              })}

            </div>

          </div>

          {/* Backend connection */}

          <div className="mt-10 bg-white border border-slate-200 rounded-xl p-6">

            <div className="flex items-center justify-between">

              <div>
                <h2 className="font-semibold text-slate-800">
                  Backend Connection
                </h2>

                <p className="text-sm text-slate-500 mt-1">
                  Django REST API health status
                </p>
              </div>

              <span className={`text-sm font-medium px-3 py-2 rounded-full ${
                backendStatus === 'Connected'
                  ? 'bg-green-50 text-green-700'
                  : backendStatus === 'Disconnected'
                    ? 'bg-red-50 text-red-700'
                    : 'bg-amber-50 text-amber-700'
              }`}>
                {backendStatus}
              </span>

            </div>

          </div>

        </div>

      </main>

    </div>
  )
}

export default Dashboard