import Link from 'next/link';
import { getDictionary } from '../../../../lib/i18n/dictionaries';

async function loadTutor(id: string) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000'}/tutors/${id}`, {
    cache: 'no-cache',
  });
  return res.json();
}

interface TutorProfilePageProps {
  params: { lng: string; id: string };
}

export default async function TutorProfilePage({ params }: TutorProfilePageProps) {
  const dict = await getDictionary(params.lng);
  const tutor = await loadTutor(params.id);
  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <div className="flex flex-col gap-6 md:flex-row md:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">{`${tutor.user.firstName ?? ''} ${tutor.user.lastName ?? ''}`}</h1>
          <p className="text-slate-600">{tutor.bio}</p>
          <p className="text-sm text-slate-500 mt-2">Languages: {tutor.languages.join(', ')}</p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm w-full md:w-72">
          <p className="text-2xl font-semibold text-slate-900">${Number(tutor.hourlyRate ?? 0).toFixed(2)}</p>
          <p className="text-sm text-slate-500">{dict.tutors.filters.price}</p>
          <Link
            href={`/${params.lng}/bookings/new?tutorId=${tutor.id}`}
            className="mt-4 inline-flex w-full justify-center rounded-md bg-brand px-4 py-2 text-sm font-medium text-white"
          >
            {dict.tutors.book}
          </Link>
        </div>
      </div>
      <section className="mt-10">
        <h2 className="text-xl font-semibold text-slate-900">Reviews</h2>
        <div className="mt-4 space-y-3">
          {(tutor.reviews ?? []).map((review: any) => (
            <div key={review.id} className="rounded-md bg-slate-50 p-4">
              <p className="font-medium text-slate-800">{review.user.firstName ?? review.user.email}</p>
              <p className="text-sm text-slate-600">Rating: {review.rating}</p>
              <p className="text-sm text-slate-600">{review.comment}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
