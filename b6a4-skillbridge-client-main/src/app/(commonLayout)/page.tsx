import Link from "next/link";
import { Button } from "@/components/ui/button";

const featuredCategories = ["Web Development", "IELTS", "Data Science", "Graphic Design"];

const steps = [
  {
    title: "Find your tutor",
    description: "Search by subject, rating, and hourly rate to discover the best tutor for your goals.",
  },
  {
    title: "Book instantly",
    description: "Select a slot from real-time availability and confirm your session in seconds.",
  },
  {
    title: "Learn and grow",
    description: "Attend live sessions, track progress, and leave reviews for future learners.",
  },
];

const highlights = [
  { label: "Active tutors", value: "200+" },
  { label: "Subjects", value: "35+" },
  { label: "Student rating", value: "4.9/5" },
  { label: "Completed sessions", value: "5,000+" },
];

export default function Home() {
  return (
    <div className="space-y-16 pb-16">
      <section className="bg-gradient-to-b from-blue-50 to-slate-50">
        <div className="container px-4 py-16 md:px-0 md:py-24">
          <div className="max-w-3xl space-y-6">
            <p className="inline-flex rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
              SkillBridge 🎓 Connect with Expert Tutors
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-slate-900 md:text-5xl">
              Learn anything from trusted tutors, on your schedule.
            </h1>
            <p className="text-base text-slate-600 md:text-lg">
              SkillBridge helps students discover tutors, book sessions instantly, and grow skills with clear progress.
            </p>
            <div className="flex flex-wrap gap-3">
              <Button asChild>
                <Link href="/tutors">Browse Tutors</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/register">Get Started</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="container px-4 md:px-0">
        <h2 className="mb-6 text-2xl font-semibold text-slate-900">Popular categories</h2>
        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
          {featuredCategories.map((category) => (
            <div key={category} className="rounded-xl border bg-white p-6 text-center shadow-sm transition hover:shadow-md">
              <p className="font-medium text-slate-800">{category}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container px-4 md:px-0">
        <div className="rounded-2xl border bg-white p-6 md:p-10">
          <h2 className="mb-6 text-2xl font-semibold text-slate-900">How SkillBridge works</h2>
          <div className="grid gap-4 md:grid-cols-3">
            {steps.map((step, index) => (
              <article key={step.title} className="rounded-xl border bg-slate-50 p-5">
                <p className="mb-3 text-sm font-semibold text-blue-600">Step {index + 1}</p>
                <h3 className="mb-2 text-lg font-semibold text-slate-900">{step.title}</h3>
                <p className="text-sm text-slate-600">{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="container px-4 md:px-0">
        <div className="grid gap-4 rounded-2xl bg-slate-900 p-8 text-white sm:grid-cols-2 md:grid-cols-4">
          {highlights.map((item) => (
            <div key={item.label} className="space-y-2">
              <p className="text-3xl font-bold">{item.value}</p>
              <p className="text-sm text-slate-200">{item.label}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
