import { Link, createFileRoute } from '@tanstack/react-router'
import { BookOpen, Clock3, GraduationCap, PlayCircle, Search, Sparkles } from 'lucide-react'
import { useMemo, useState } from 'react'

export const Route = createFileRoute('/')({
  component: Home,
})

type Track = 'Design' | 'Development' | 'Business'

type Course = {
  id: string
  title: string
  track: Track
  level: 'Beginner' | 'Intermediate' | 'Advanced'
  lessons: number
  progress: number
  duration: string
}

const courses: Course[] = [
  {
    id: 'ux-foundations',
    title: 'UX Foundations for Product Teams',
    track: 'Design',
    level: 'Beginner',
    lessons: 12,
    progress: 35,
    duration: '3h 20m',
  },
  {
    id: 'react-architecture',
    title: 'React Architecture in Production',
    track: 'Development',
    level: 'Intermediate',
    lessons: 18,
    progress: 55,
    duration: '5h 40m',
  },
  {
    id: 'growth-metrics',
    title: 'Growth Metrics and Retention Loops',
    track: 'Business',
    level: 'Beginner',
    lessons: 10,
    progress: 20,
    duration: '2h 50m',
  },
  {
    id: 'system-design',
    title: 'System Design for Scalable Platforms',
    track: 'Development',
    level: 'Advanced',
    lessons: 16,
    progress: 5,
    duration: '6h 10m',
  },
]

function Home() {
  const [selectedTrack, setSelectedTrack] = useState<Track | 'All'>('All')
  const [query, setQuery] = useState('')
  const [enrolled, setEnrolled] = useState<string[]>(['ux-foundations', 'react-architecture'])
  const [progressByCourse, setProgressByCourse] = useState<Record<string, number>>(
    () => Object.fromEntries(courses.map((course) => [course.id, course.progress])) as Record<string, number>,
  )

  const filteredCourses = useMemo(() => {
    return courses.filter((course) => {
      const matchesTrack = selectedTrack === 'All' || course.track === selectedTrack
      const matchesQuery =
        query.trim().length === 0 ||
        course.title.toLowerCase().includes(query.trim().toLowerCase())
      return matchesTrack && matchesQuery
    })
  }, [query, selectedTrack])

  const enrolledCourses = courses.filter((course) => enrolled.includes(course.id))
  const averageProgress =
    enrolledCourses.length > 0
      ? Math.round(
          enrolledCourses.reduce((sum, course) => sum + progressByCourse[course.id], 0) /
            enrolledCourses.length,
        )
      : 0

  const lessonsRemaining = enrolledCourses.reduce(
    (sum, course) =>
      sum + Math.max(Math.round(((100 - progressByCourse[course.id]) / 100) * course.lessons), 0),
    0,
  )

  const toggleEnrollment = (courseId: string) => {
    setEnrolled((current) =>
      current.includes(courseId)
        ? current.filter((id) => id !== courseId)
        : [...current, courseId],
    )
  }

  const completeLesson = (courseId: string) => {
    if (!enrolled.includes(courseId)) {
      return
    }

    setProgressByCourse((current) => ({
      ...current,
      [courseId]: Math.min(current[courseId] + 10, 100),
    }))
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-emerald-50/60 to-cyan-50/60">
      <section className="px-4 pt-20 pb-14">
        <div className="mx-auto max-w-6xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-emerald-300/70 bg-white/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-emerald-700">
            <Sparkles size={14} />
            Interactive Learning Platform
          </p>
          <h1 className="mt-6 max-w-4xl text-5xl font-black tracking-tight text-slate-900 md:text-7xl">
            learnidme helps learners build skills with hands-on progress.
          </h1>
          <p className="mt-6 max-w-3xl text-lg text-slate-700 md:text-xl">
            Browse tracks, enroll instantly, and update progress in real time.
            Every course card below is fully interactive, so the website feels
            like a live learning dashboard instead of a static page.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#catalog"
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-3 font-semibold text-white transition hover:bg-slate-700"
            >
              Explore Courses <PlayCircle size={18} />
            </a>
            <Link
              to="/faq"
              className="rounded-xl border border-slate-300 bg-white px-6 py-3 font-semibold text-slate-800 transition hover:border-slate-400"
            >
              View LMS FAQ
            </Link>
          </div>
        </div>
      </section>

      <section className="px-4 pb-10">
        <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-3">
          <StatCard icon={<GraduationCap size={20} />} label="Enrolled Courses" value={String(enrolledCourses.length)} />
          <StatCard icon={<BookOpen size={20} />} label="Average Progress" value={`${averageProgress}%`} />
          <StatCard icon={<Clock3 size={20} />} label="Lessons Remaining" value={String(lessonsRemaining)} />
        </div>
      </section>

      <section id="catalog" className="px-4 pb-20">
        <div className="mx-auto max-w-6xl rounded-3xl border border-slate-200 bg-white/85 p-6 shadow-sm backdrop-blur md:p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <h2 className="text-3xl font-bold text-slate-900">Course Catalog</h2>
            <div className="flex flex-wrap gap-2">
              {(['All', 'Design', 'Development', 'Business'] as const).map((track) => (
                <button
                  key={track}
                  onClick={() => setSelectedTrack(track)}
                  className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${
                    selectedTrack === track
                      ? 'border-emerald-600 bg-emerald-600 text-white'
                      : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400'
                  }`}
                >
                  {track}
                </button>
              ))}
            </div>
          </div>

          <label className="mt-5 flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-600">
            <Search size={18} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search a course..."
              className="w-full border-none bg-transparent text-slate-900 outline-none"
            />
          </label>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {filteredCourses.map((course) => {
              const isEnrolled = enrolled.includes(course.id)
              const progress = progressByCourse[course.id]

              return (
                <article key={course.id} className="rounded-2xl border border-slate-200 bg-white p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
                        {course.track} · {course.level}
                      </p>
                      <h3 className="mt-2 text-xl font-semibold text-slate-900">{course.title}</h3>
                    </div>
                    <span className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
                      {course.duration}
                    </span>
                  </div>

                  <p className="mt-4 text-sm text-slate-600">{course.lessons} lessons</p>
                  <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full rounded-full bg-emerald-500 transition-all"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <p className="mt-2 text-sm font-medium text-slate-700">Progress: {progress}%</p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    <button
                      onClick={() => toggleEnrollment(course.id)}
                      className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                        isEnrolled
                          ? 'border border-rose-300 bg-rose-50 text-rose-700 hover:bg-rose-100'
                          : 'border border-emerald-300 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                      }`}
                    >
                      {isEnrolled ? 'Unenroll' : 'Enroll'}
                    </button>
                    <button
                      onClick={() => completeLesson(course.id)}
                      disabled={!isEnrolled || progress >= 100}
                      className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition enabled:hover:bg-slate-700 disabled:cursor-not-allowed disabled:bg-slate-300"
                    >
                      Complete Lesson
                    </button>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 px-4 py-8 text-center text-sm text-slate-600">
        &copy; 2026 learnidme. Interactive learning management system.
      </footer>
    </div>
  )
}

function StatCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode
  label: string
  value: string
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white/90 p-5 shadow-sm">
      <div className="inline-flex rounded-lg bg-slate-100 p-2 text-slate-700">{icon}</div>
      <p className="mt-3 text-sm font-medium text-slate-500">{label}</p>
      <p className="mt-1 text-3xl font-bold text-slate-900">{value}</p>
    </div>
  )
}
