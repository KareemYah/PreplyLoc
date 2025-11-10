'use client';

import { useSearchParams, useRouter, useParams } from 'next/navigation';
import { useState } from 'react';
import { createBooking } from '../../../../lib/api';
import { useTranslation } from 'react-i18next';

export default function BookingPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const params = useParams<{ lng: string }>();
  const tutorId = searchParams.get('tutorId') ?? '';
  const { t } = useTranslation();
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const start = new Date(`${date}T${time}:00`);
    const end = new Date(start.getTime() + 60 * 60 * 1000);
    const booking = await createBooking({ userId: 'demo-user', tutorId, start, end });
    setLoading(false);
    router.push(`/${params?.lng ?? 'en'}/payments?bookingId=${booking.id}`);
  };

  return (
    <div className="mx-auto max-w-xl px-6 py-12">
      <h1 className="text-2xl font-semibold text-slate-900">{t('booking.title')}</h1>
      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700">{t('booking.selectSlot')}</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="mt-2 w-full rounded-md border px-4 py-2"
            required
          />
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="mt-2 w-full rounded-md border px-4 py-2"
            required
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-md bg-brand px-4 py-2 font-semibold text-white"
        >
          {loading ? 'Loading...' : t('booking.payment')}
        </button>
      </form>
    </div>
  );
}
