import Link from 'next/link'

const featuredCourses = [
  { id: 'react-fundamentals', title: '??????? React', desc: '???? ????? ?? React', level: '?????' },
  { id: 'next-advanced', title: 'Next.js ?????', desc: '?????? ?????? ????? ??????? ?????', level: '?????' },
  { id: 'ai-for-web', title: '?????? ????????? ?????', desc: '????? ????? AI ?? ?????', level: '?????' }
]

export default function HomePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <header className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold">????? ???????</h1>
        <nav className="space-x-4 space-x-reverse">
          <Link href="/dashboard" className="text-brand-700 hover:underline">???? ??????</Link>
          <Link href="/forum" className="hover:underline">???????</Link>
          <Link href="/chat" className="hover:underline">???????</Link>
        </nav>
      </header>

      <section className="mb-10">
        <h2 className="text-xl font-semibold mb-4">????? ?????</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {featuredCourses.map(c => (
            <Link key={c.id} href={`/courses/${c.id}`} className="block border rounded-lg p-4 bg-white hover:shadow">
              <h3 className="font-semibold">{c.title}</h3>
              <p className="text-sm text-gray-600">{c.desc}</p>
              <div className="mt-2 text-xs bg-brand-50 text-brand-700 inline-block px-2 py-1 rounded">{c.level}</div>
            </Link>
          ))}
        </div>
      </section>

      <section className="grid md:grid-cols-2 gap-6">
        <div className="p-4 bg-white rounded-lg border">
          <h3 className="font-semibold mb-2">???? ?? ??? ?????</h3>
          <Link href="/dashboard" className="text-brand-600 hover:underline">???????? ??? ???? ??????</Link>
        </div>
        <div className="p-4 bg-white rounded-lg border">
          <h3 className="font-semibold mb-2">???? ??? ????????</h3>
          <Link href="/certificates" className="text-brand-600 hover:underline">??? ????????</Link>
        </div>
      </section>
    </div>
  )
}
