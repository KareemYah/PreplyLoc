import Link from 'next/link';
import { getDictionary } from '../../lib/i18n/dictionaries';

interface LandingPageProps {
  params: { lng: string };
}

export default async function LandingPage({ params }: LandingPageProps) {
  const dict = await getDictionary(params.lng);
  return (
    <div className="min-h-screen bg-white">
      <header className="max-w-6xl mx-auto px-6 py-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-4xl font-bold text-slate-900">{dict.hero.title}</h1>
          <p className="mt-4 text-lg text-slate-600">{dict.hero.subtitle}</p>
          <div className="mt-6 flex gap-3">
            <Link href={`/${params.lng}/tutors`} className="px-6 py-3 rounded-md bg-brand text-white font-semibold">
              {dict.hero.cta}
            </Link>
            <Link href={`/${params.lng}/tutors/become`} className="px-6 py-3 rounded-md border border-brand text-brand font-semibold">
              {dict.hero.secondaryCta}
            </Link>
          </div>
        </div>
        <div className="bg-brand/10 rounded-xl p-6 w-full md:w-96">
          <h2 className="text-xl font-semibold mb-4">{dict.hero.scheduleHeading}</h2>
          <form className="grid grid-cols-1 gap-4">
            <input className="border rounded-md px-4 py-2" placeholder={dict.hero.inputs.language} />
            <input className="border rounded-md px-4 py-2" placeholder={dict.hero.inputs.subject} />
            <input className="border rounded-md px-4 py-2" placeholder={dict.hero.inputs.date} />
            <button className="bg-brand text-white py-2 rounded-md">{dict.hero.scheduleCta}</button>
          </form>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-6">
        <section className="py-12">
          <h2 className="text-2xl font-semibold text-slate-900">{dict.features.title}</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {dict.features.items.map((feature) => (
              <div key={feature.title} className="bg-slate-50 p-6 rounded-lg shadow-sm">
                <h3 className="font-semibold text-lg text-slate-800">{feature.title}</h3>
                <p className="text-sm text-slate-600 mt-2">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
