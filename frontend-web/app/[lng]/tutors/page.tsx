import { TutorCard } from '../../../components/TutorCard';
import { getDictionary } from '../../../lib/i18n/dictionaries';

async function loadTutors() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:4000'}/tutors`, { next: { revalidate: 60 } });
  return res.json();
}

interface TutorsPageProps {
  params: { lng: string };
}

export default async function TutorsPage({ params }: TutorsPageProps) {
  const dict = await getDictionary(params.lng);
  const tutors = await loadTutors();
  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="text-3xl font-bold text-slate-900">{dict.hero.cta}</h1>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {tutors.map((tutor: any) => (
          <TutorCard
            key={tutor.id}
            tutor={{
              id: tutor.id,
              name: `${tutor.user.firstName ?? ''} ${tutor.user.lastName ?? ''}`.trim() || tutor.user.email,
              languages: tutor.languages,
              hourlyRate: Number(tutor.hourlyRate ?? 0),
              rating: tutor.averageRating ?? 0,
            }}
            bookLabel={dict.tutors.book}
          />
        ))}
      </div>
    </div>
  );
}
