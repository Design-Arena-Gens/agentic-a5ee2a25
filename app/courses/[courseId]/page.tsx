import Link from 'next/link'
import { notFound } from 'next/navigation'

const COURSE_MAP: Record<string, { title: string, lessons: { id: string, title: string }[] }> = {
  'react-fundamentals': {
    title: '??????? React',
    lessons: [
      { id: 'intro-react', title: '????? ??? React' },
      { id: 'components', title: '???????? ???????' },
    ]
  },
  'next-advanced': {
    title: 'Next.js ?????',
    lessons: [
      { id: 'routing', title: '??????? ???????' },
      { id: 'data-fetching', title: '??? ????????' },
    ]
  },
  'ai-for-web': {
    title: '?????? ????????? ?????',
    lessons: [
      { id: 'ml-basics', title: '??????? ???? ?????' },
      { id: 'integrations', title: '????? ?????? AI' },
    ]
  }
}

export default function CoursePage({ params }: { params: { courseId: string } }) {
  const course = COURSE_MAP[params.courseId]
  if (!course) return notFound()
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-4">{course.title}</h1>
      <ul className="space-y-2">
        {course.lessons.map(lesson => (
          <li key={lesson.id} className="p-3 bg-white border rounded flex items-center justify-between">
            <span>{lesson.title}</span>
            <div className="space-x-2 space-x-reverse">
              <Link className="text-brand-700" href={`/lesson/${lesson.id}`}>?????? ?????</Link>
              <Link className="text-gray-700" href={`/quiz/${lesson.id}`}>??????</Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
