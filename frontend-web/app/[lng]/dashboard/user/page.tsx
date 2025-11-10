import { getDictionary } from '../../../../lib/i18n/dictionaries';

export default async function UserDashboard({ params }: { params: { lng: string } }) {
  const dict = await getDictionary(params.lng);
  const lessons = [
    { id: 1, tutor: 'Yael Cohen', date: '2024-04-15 10:00' },
    { id: 2, tutor: 'Carlos Ruiz', date: '2024-04-17 17:00' },
  ];
  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <h1 className="text-3xl font-semibold text-slate-900">{dict.dashboard.upcomingLessons}</h1>
      <div className="mt-6 space-y-4">
        {lessons.map((lesson) => (
          <div key={lesson.id} className="rounded-md border border-slate-200 bg-white p-4 shadow-sm">
            <p className="font-medium text-slate-800">{lesson.tutor}</p>
            <p className="text-sm text-slate-500">{lesson.date}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
