'use client';

import { useState } from 'react';
import { useTranslation } from 'react-i18next';

export default function ClassroomPage() {
  const { t } = useTranslation();
  const [notes, setNotes] = useState('');

  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <h1 className="text-3xl font-semibold text-slate-900">{t('classroom.title')}</h1>
      <div className="mt-6 grid gap-6 md:grid-cols-3">
        <div className="aspect-video rounded-md bg-black/80 md:col-span-2"></div>
        <div className="rounded-md border bg-white p-4 shadow-sm">
          <button className="w-full rounded-md bg-brand px-4 py-2 font-semibold text-white">
            {t('classroom.join')}
          </button>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="mt-4 h-40 w-full rounded-md border px-3 py-2"
            placeholder={t('classroom.notesPlaceholder') ?? ''}
          />
        </div>
      </div>
    </div>
  );
}
