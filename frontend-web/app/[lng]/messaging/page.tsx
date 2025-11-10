'use client';

import { useEffect, useState } from 'react';
import { fetchConversations } from '../../../lib/api';
import { useTranslation } from 'react-i18next';

export default function MessagingPage() {
  const { t } = useTranslation();
  const [conversations, setConversations] = useState<any[]>([]);
  const [message, setMessage] = useState('');

  useEffect(() => {
    fetchConversations('demo-user').then(setConversations);
  }, []);

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <h1 className="text-3xl font-semibold text-slate-900">{t('messaging.title')}</h1>
      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div className="space-y-3">
          {conversations.map((conversation) => (
            <div key={conversation.id} className="rounded-md border bg-white p-4 shadow-sm">
              <p className="font-medium text-slate-800">{conversation.tutor.user.firstName}</p>
              <p className="text-sm text-slate-500">
                {conversation.messages?.at(-1)?.content ?? 'No messages yet'}
              </p>
            </div>
          ))}
        </div>
        <form className="flex h-full flex-col rounded-md border bg-white p-4 shadow-sm">
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="flex-1 rounded-md border px-3 py-2"
            placeholder={t('messaging.title') ?? ''}
          />
          <button type="submit" className="mt-3 rounded-md bg-brand px-4 py-2 font-semibold text-white">
            {t('messaging.send')}
          </button>
        </form>
      </div>
    </div>
  );
}
