'use client';

import Link from 'next/link';

type Props = {
  tutor: {
    id: string;
    name: string;
    languages: string[];
    hourlyRate: number;
    rating: number;
  };
  bookLabel: string;
};

export function TutorCard({ tutor, bookLabel }: Props) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-slate-900">{tutor.name}</h3>
          <p className="text-sm text-slate-500">{tutor.languages.join(', ')}</p>
        </div>
        <span className="rounded-full bg-brand/10 px-3 py-1 text-sm font-semibold text-brand">★ {tutor.rating.toFixed(1)}</span>
      </div>
      <div className="mt-4 flex items-center justify-between">
        <span className="text-slate-700">${tutor.hourlyRate.toFixed(2)}/hr</span>
        <Link
          href={`./${tutor.id}`}
          className="rounded-md bg-brand px-4 py-2 text-sm font-medium text-white shadow hover:bg-brand-dark"
        >
          {bookLabel}
        </Link>
      </div>
    </div>
  );
}
