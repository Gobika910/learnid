import { createFileRoute } from '@tanstack/react-router'
import { ChevronDown } from 'lucide-react'
import { useMemo, useState } from 'react'

export const Route = createFileRoute('/faq')({
  component: FAQ,
})

type Category = 'General' | 'Courses' | 'Progress' | 'Billing'

const faqs: Array<{ category: Category; question: string; answer: string }> = [
  {
    category: 'General',
    question: 'What is learnidme?',
    answer:
      'learnidme is an interactive learning management system where learners can enroll in courses, track lesson completion, and monitor progress from one dashboard.',
  },
  {
    category: 'Courses',
    question: 'Can learners switch tracks after enrolling?',
    answer:
      'Yes. Learners can enroll or unenroll at any time and mix tracks such as Design, Development, and Business based on their current goals.',
  },
  {
    category: 'Progress',
    question: 'How is progress updated?',
    answer:
      'Progress updates immediately after completing a lesson action, and dashboard statistics refresh live so users can always see current learning momentum.',
  },
  {
    category: 'Progress',
    question: 'Can mentors monitor completion rates?',
    answer:
      'The platform supports progress visibility per course and can be extended with mentor dashboards and analytics views for teams.',
  },
  {
    category: 'Billing',
    question: 'Does learnidme support team plans?',
    answer:
      'Yes. The LMS can support individual seats and team-based subscriptions, including onboarding workflows for organizations.',
  },
  {
    category: 'General',
    question: 'Is this website static?',
    answer:
      'No. The website is interactive and state-driven, with dynamic filters, enrollment actions, and live progress behavior across the main experience.',
  },
]

function FAQ() {
  const [category, setCategory] = useState<Category | 'All'>('All')

  const filteredFaqs = useMemo(
    () =>
      category === 'All'
        ? faqs
        : faqs.filter((faq) => faq.category === category),
    [category],
  )

  return (
    <div className="min-h-screen bg-gradient-to-b from-cyan-50/40 via-white to-emerald-50/60 px-4 py-20">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-center text-4xl font-bold text-slate-900 md:text-5xl">
          learnidme FAQ
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-center text-slate-700">
          Filter questions by category and expand answers to learn how the LMS
          experience works.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-2">
          {(['All', 'General', 'Courses', 'Progress', 'Billing'] as const).map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`rounded-full border px-4 py-1.5 text-sm font-medium transition ${
                category === item
                  ? 'border-emerald-600 bg-emerald-600 text-white'
                  : 'border-slate-300 bg-white text-slate-700 hover:border-slate-400'
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mt-8 space-y-3">
          {filteredFaqs.map((faq) => (
            <Accordion
              key={faq.question}
              category={faq.category}
              question={faq.question}
              answer={faq.answer}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

function Accordion({
  category,
  question,
  answer,
}: {
  category: Category
  question: string
  answer: string
}) {
  const [open, setOpen] = useState(false)

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white/90">
      <button
        onClick={() => setOpen((state) => !state)}
        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition hover:bg-slate-50"
      >
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
            {category}
          </p>
          <p className="mt-1 text-lg font-medium text-slate-900">{question}</p>
        </div>
        <ChevronDown
          size={20}
          className={`shrink-0 transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>
      {open && <div className="px-5 pb-5 leading-relaxed text-slate-700">{answer}</div>}
    </div>
  )
}
