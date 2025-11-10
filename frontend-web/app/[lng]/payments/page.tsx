'use client';

import { useSearchParams, useParams, useRouter } from 'next/navigation';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { confirmPayment } from '../../../lib/api';

const providers = [
  { id: 'stripe', label: 'Stripe' },
  { id: 'pelecard', label: 'Pelecard' },
  { id: 'tranzila', label: 'Tranzila' },
];

export default function PaymentPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const { t } = useTranslation();
  const bookingId = searchParams.get('bookingId') ?? '';
  const params = useParams<{ lng: string }>();
  const [provider, setProvider] = useState(providers[0].id);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await confirmPayment({ bookingId, provider, token: 'demo-token' });
    setLoading(false);
    router.push(`/${params?.lng ?? 'en'}/dashboard/user`);
  };

  return (
    <div className="mx-auto max-w-lg px-6 py-12">
      <h1 className="text-2xl font-semibold text-slate-900">{t('payment.title')}</h1>
      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <label className="block text-sm font-medium text-slate-700">{t('payment.providerLabel')}</label>
        <select
          value={provider}
          onChange={(e) => setProvider(e.target.value)}
          className="w-full rounded-md border px-4 py-2"
        >
          {providers.map((item) => (
            <option key={item.id} value={item.id}>
              {item.label}
            </option>
          ))}
        </select>
        <button type="submit" className="w-full rounded-md bg-brand px-4 py-2 font-semibold text-white" disabled={loading}>
          {loading ? '...' : t('payment.pay')}
        </button>
      </form>
    </div>
  );
}
