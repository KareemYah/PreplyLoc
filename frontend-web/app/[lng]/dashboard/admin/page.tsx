export default function AdminDashboard() {
  const requests = [
    { id: 'tutor-1', name: 'Noa Levi', status: 'pending' },
    { id: 'tutor-2', name: 'Miguel Perez', status: 'pending' },
  ];
  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="text-3xl font-semibold text-slate-900">Admin Console</h1>
      <div className="mt-6 space-y-4">
        {requests.map((request) => (
          <div key={request.id} className="flex items-center justify-between rounded-md border bg-white p-4 shadow-sm">
            <div>
              <p className="font-medium text-slate-800">{request.name}</p>
              <p className="text-sm text-slate-500">Status: {request.status}</p>
            </div>
            <button className="rounded-md bg-brand px-4 py-2 text-sm font-semibold text-white">Approve</button>
          </div>
        ))}
      </div>
    </div>
  );
}
