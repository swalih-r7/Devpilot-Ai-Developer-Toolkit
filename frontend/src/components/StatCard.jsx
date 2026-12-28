function StatCard({ title, value, description, icon: Icon }) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">

      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500">
          {title}
        </p>

        <div className="bg-indigo-50 text-indigo-600 p-3 rounded-lg">
          <Icon size={22} />
        </div>
      </div>

      <h3 className="text-3xl font-bold text-slate-800 mt-5">
        {value}
      </h3>

      <p className="text-xs text-slate-500 mt-2">
        {description}
      </p>

    </div>
  )
}

export default StatCard