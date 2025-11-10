import { getDictionary } from '../../../../lib/i18n/dictionaries';

export default async function TutorDashboard({ params }: { params: { lng: string } }) {
  const dict = await getDictionary(params.lng);
  const stats = { earnings: 1240, students: 12 };
  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <h1 className="text-3xl font-semibold text-slate-900">Tutor Overview</h1>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="rounded-md border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-sm text-slate-500">{dict.dashboard.earnings}</p>
          <p className="text-2xl font-semibold text-slate-900">${stats.earnings}</p>
        </div>
        <div className="rounded-md border border-slate-200 bg-white p-4 shadow-sm">
          <p className="text-sm text-slate-500">{dict.dashboard.students}</p>
          <p className="text-2xl font-semibold text-slate-900">{stats.students}</p>
        </div>
      </div>
    </div>
  );
}
