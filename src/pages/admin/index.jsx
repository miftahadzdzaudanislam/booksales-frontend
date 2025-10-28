export default function Dashboard() {
  return (
    <div className="min-h-screen p-6 bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <header className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-semibold">Admin Dashboard</h1>
        </div>
      </header>

      <main className="grid gap-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        <Card title="Books" />
        <Card title="Users" />
        <Card title="Authors" />
        <Card title="Genres" />
        <Card title="Transactions" />
      </main>
    </div>
  );
}

function Card({ title }) {
  return (
    <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-4 shadow-sm">
      <div className="text-xs text-gray-500 dark:text-gray-400">{title}</div>
      <div className="mt-3 text-2xl font-semibold text-gray-900 dark:text-gray-100">—</div>
    </div>
  );
}