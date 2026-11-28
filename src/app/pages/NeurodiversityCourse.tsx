import { CalendarDays, MapPin, Sparkles, Users, Wallet } from "lucide-react";
import { PageHero, Eyebrow } from "../components/design";

const carouselSlides = [
  {
    src: "/course-carousel/neurodiversity-slide-1.webp",
    alt: "Kya aap jaante hain? Every Child Has a Different Story — Understanding Neurodiversity course, slide 1 of 9",
  },
  {
    src: "/course-carousel/neurodiversity-slide-2.webp",
    alt: "Introducing Understanding Neurodiversity — a learning journey for parents, teachers and caregivers, slide 2 of 9",
  },
  {
    src: "/course-carousel/neurodiversity-slide-3.webp",
    alt: "Who is this course for? Parents, teachers and caregivers — slide 3 of 9",
  },
  {
    src: "/course-carousel/neurodiversity-slide-4.webp",
    alt: "4 modules, 4 experts: Behaviour Therapy, Speech Therapy, Occupational Therapy and Remedial Therapy — slide 4 of 9",
  },
  {
    src: "/course-carousel/neurodiversity-slide-5.webp",
    alt: "Who teaches? Sessions are led by faculty of The Willow Village together with external practitioners from the field — slide 5 of 9",
  },
  {
    src: "/course-carousel/neurodiversity-slide-6.webp",
    alt: "And there's more: Orientation, Personal Growth and Mental Health, Self-Appraisal, Assessment and Certificate Distribution — slide 6 of 9",
  },
  {
    src: "/course-carousel/neurodiversity-slide-7.webp",
    alt: "When and where: 5 December 2026 to 3 January 2027, every Saturday and Sunday, physical classes at B-8, Block 12, Federal B Area, Gulberg Town, Karachi — slide 7 of 9",
  },
  {
    src: "/course-carousel/neurodiversity-slide-8.webp",
    alt: "Course fee PKR 20,000 — Early Bird Discount PKR 2,000 and Group Registration PKR 2,000 off for 2 people together — slide 8 of 9",
  },
  {
    src: "/course-carousel/neurodiversity-slide-9.webp",
    alt: "Register now! Registration closes 28 November 2026 — scan to register, or call / WhatsApp 0322-0277871 — slide 9 of 9",
  },
];

const modules = [
  { title: "Behaviour Therapy (BT)", teacher: "Ms. Amna Qamar", color: "#EF7D5C" },
  { title: "Speech Therapy (ST)", teacher: "Syed Naushad", color: "#45A5C9" },
  { title: "Occupational Therapy (OT)", teacher: "Dr. Maliha Sajid", color: "#2FB3A3" },
  { title: "Remedial Therapy (RT)", teacher: "Ms. Urooj Anees", color: "#F5A623" },
];

export function NeurodiversityCourse() {
  return (
    <div className="pt-[72px] min-h-screen bg-[#F7F4EC]">
      <PageHero
        eyebrow="Professional Training Course"
        title="Understanding Neurodiversity"
        subtitle="A Learning Journey for Parents, Teachers & Caregivers"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        {/* Quick facts */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-10">
          <div className="card-lift bg-white rounded-3xl p-6 shadow-lg border border-[#E4DCC6] text-center overflow-hidden">
            <div aria-hidden className="h-1.5 -mx-6 -mt-6 mb-5 bg-[#F5A623]" />
            <CalendarDays className="w-7 h-7 mx-auto mb-2.5 text-[#F5A623]" />
            <h3 className="font-bold text-[#4E6327] text-base mb-1.5">Course Dates</h3>
            <p className="text-lg font-bold text-[#A67C52]">5 December 2026 – 3 January 2027</p>
          </div>
          <div className="card-lift bg-white rounded-3xl p-6 shadow-lg border border-[#E4DCC6] text-center overflow-hidden">
            <div aria-hidden className="h-1.5 -mx-6 -mt-6 mb-5 bg-[#EF7D5C]" />
            <Wallet className="w-7 h-7 mx-auto mb-2.5 text-[#EF7D5C]" />
            <h3 className="font-bold text-[#4E6327] text-base mb-1.5">Course Fee</h3>
            <p className="text-lg font-bold text-[#A67C52]">PKR 20,000</p>
          </div>
          <div className="card-lift bg-white rounded-3xl p-6 shadow-lg border border-[#E4DCC6] text-center overflow-hidden">
            <div aria-hidden className="h-1.5 -mx-6 -mt-6 mb-5 bg-[#45A5C9]" />
            <Sparkles className="w-7 h-7 mx-auto mb-2.5 text-[#45A5C9]" />
            <h3 className="font-bold text-[#4E6327] text-base mb-1.5">Registration Closes</h3>
            <p className="text-lg font-bold text-[#A67C52]">Saturday, 28 November 2026</p>
          </div>
        </div>

        {/* Main content + sticky sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.55fr_1fr] gap-8 items-start mb-10">
          <div className="space-y-8">
            <article className="bg-white rounded-[2rem] p-8 md:p-10 shadow-lg border border-[#E4DCC6]">
              <Eyebrow>About the Course</Eyebrow>
              <h2 className="text-2xl sm:text-4xl font-bold text-[#4E6327] tracking-tight mb-5">
                Every Child Has a Different Story
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4 text-[17px]">
                Kya aap jaante hain? Every child has a different story.{" "}
                <strong className="text-[#4E6327]">Understanding Neurodiversity</strong> is a learning
                journey created for the adults around the child — parents, teachers and caregivers —
                who want to understand that story better.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4 text-[17px]">
                The course is built around four modules, each led by an expert in the field:
                Behaviour Therapy, Speech Therapy, Occupational Therapy and Remedial Therapy.
                Alongside the modules, the journey also includes orientation, personal growth &amp;
                mental health, self-appraisal, and an assessment with certificate distribution.
              </p>
              <p className="text-gray-600 leading-relaxed text-[17px]">
                Sessions are led by the faculty of The Willow Village, together with external
                practitioners from the field. Classes are physical, held every Saturday and Sunday
                from 5 December 2026 to 3 January 2027 at The Willow Village in Federal B Area,
                Karachi.
              </p>
            </article>

            <div className="bg-white rounded-[2rem] p-8 md:p-10 shadow-lg border border-[#E4DCC6]">
              <div className="flex items-center gap-3.5 mb-5">
                <span className="w-11 h-11 rounded-2xl bg-[#6FA83C]/15 flex items-center justify-center shrink-0">
                  <Users className="w-6 h-6 text-[#6FA83C]" />
                </span>
                <h2 className="text-2xl font-bold text-[#4E6327]">Who Is This Course For?</h2>
              </div>
              <div className="flex flex-wrap gap-3 mb-7">
                {[
                  { label: "Parents", color: "#6FA83C" },
                  { label: "Teachers", color: "#EF7D5C" },
                  { label: "Caregivers", color: "#45A5C9" },
                ].map((who) => (
                  <span
                    key={who.label}
                    className="text-white font-semibold px-6 py-2.5 rounded-full text-sm shadow-md transition-transform hover:scale-105"
                    style={{ backgroundColor: who.color }}
                  >
                    {who.label}
                  </span>
                ))}
              </div>
              <h3 className="font-bold text-[#4E6327] text-lg mb-2">Who Teaches?</h3>
              <p className="text-gray-600 leading-relaxed">
                Led by experts from the field — sessions are led by faculty of The Willow Village,
                together with external practitioners from the field.
              </p>
            </div>

            <div className="bg-white rounded-[2rem] p-8 md:p-10 shadow-lg border border-[#E4DCC6]">
              <Eyebrow>Curriculum</Eyebrow>
              <h2 className="text-2xl md:text-3xl font-bold text-[#4E6327] tracking-tight mb-6">4 Modules, 4 Experts</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {modules.map((module, index) => (
                  <div
                    key={module.title}
                    className="card-lift relative bg-[#F7F4EC] rounded-3xl p-6 border border-[#E4DCC6] shadow-sm hover:shadow-md overflow-hidden"
                  >
                    <div aria-hidden className="h-1.5 -mx-6 -mt-6 mb-5" style={{ backgroundColor: module.color }} />
                    <span aria-hidden className="absolute top-4 right-5 text-4xl font-bold text-[#4E6327]/10">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="font-bold text-[#4E6327] text-base mb-2">{module.title}</h3>
                    <p className="text-lg font-bold text-[#A67C52]">{module.teacher}</p>
                  </div>
                ))}
              </div>
              <h3 className="font-bold text-[#4E6327] text-lg mt-9 mb-3">And There&apos;s More</h3>
              <ul className="text-gray-600 leading-relaxed space-y-2 list-disc list-inside">
                <li>
                  Orientation, Personal Growth &amp; Mental Health:{" "}
                  <strong className="text-[#A67C52]">Ms. Urooj Shahzad</strong>
                </li>
                <li>
                  Self-Appraisal: <strong className="text-[#A67C52]">Manzar</strong>
                </li>
                <li>Assessment &amp; Certificate Distribution</li>
              </ul>
            </div>
          </div>

          {/* Sticky sidebar: when/where, fee, register */}
          <aside className="sticky-summary space-y-6">
            <div className="bg-white rounded-[2rem] p-7 shadow-lg border border-[#E4DCC6]">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-10 h-10 rounded-2xl bg-[#45A5C9]/15 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-[#45A5C9]" />
                </span>
                <h3 className="font-bold text-[#4E6327] text-lg">When &amp; Where?</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                <strong className="text-[#A67C52]">5 December 2026 – 3 January 2027</strong>
                <br />
                Every Saturday &amp; Sunday
                <br />
                Physical Classes
                <br />
                House# B, 8, Federal B Area Block 12, Gulberg Town, Karachi, 75950
              </p>
            </div>

            <div className="bg-white rounded-[2rem] p-7 shadow-lg border border-[#E4DCC6]">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-10 h-10 rounded-2xl bg-[#F5A623]/15 flex items-center justify-center shrink-0">
                  <Wallet className="w-5 h-5 text-[#F5A623]" />
                </span>
                <h3 className="font-bold text-[#4E6327] text-lg">Course Fee</h3>
              </div>
              <p className="text-gray-600 leading-relaxed">
                <strong className="text-[#A67C52]">PKR 20,000</strong>
                <br />
                Early Bird Discount: PKR 2,000
                <br />
                Group Registration: PKR 2,000 off (2 people together)
              </p>
            </div>

            <div className="relative overflow-hidden bg-gradient-to-br from-[#6FA83C] via-[#2FB3A3] to-[#42581F] animated-gradient rounded-[2rem] p-7 shadow-xl text-center">
              <div aria-hidden className="pattern-dots absolute inset-0 opacity-40" />
              <div className="relative">
                <h2 className="text-2xl font-bold text-white mb-4">Register Now</h2>
                <p className="text-white/85 text-sm leading-relaxed mb-6">
                  Registration closes Saturday, 28 November 2026. Fill in the registration form to book
                  your place, or scan the QR code. For questions, call / WhatsApp:{" "}
                  <a href="tel:+923220277871" className="font-semibold text-white underline underline-offset-2">
                    0322-0277871
                  </a>
                </p>
                <a
                  href="https://docs.google.com/forms/d/e/1FAIpQLSf-1KE_KtVZTSEV-jnqyURHjOg1N2hVWZ_OHwzuqRnaLyGljQ/viewform"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block bg-white text-[#4E6327] font-bold px-9 py-3.5 rounded-full shadow-md hover:bg-[#F1E7CE] transition-all hover:scale-105 text-base mb-7"
                >
                  Register Now
                </a>
                <div>
                  <div className="bg-white rounded-2xl p-3 w-fit mx-auto shadow-md">
                    <img
                      src="/neurodiversity-course-qr.png"
                      alt="Scan to Register — Understanding Neurodiversity course registration QR code"
                      className="w-44 h-auto rounded-lg"
                    />
                  </div>
                  <p className="text-white/85 text-sm mt-3">Scan to Register</p>
                </div>
              </div>
            </div>
          </aside>
        </div>

        {/* Slides gallery */}
        <div className="bg-white rounded-[2rem] p-8 md:p-10 shadow-lg border border-[#E4DCC6] mb-8">
          <Eyebrow center>Course Announcement</Eyebrow>
          <h2 className="text-2xl md:text-3xl font-bold text-[#4E6327] tracking-tight mb-2 text-center">
            Course Slides
          </h2>
          <p className="text-gray-500 text-sm text-center mb-7">
            The complete Understanding Neurodiversity course announcement, slide by slide.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {carouselSlides.map((slide) => (
              <div
                key={slide.src}
                className="img-zoom rounded-2xl border border-[#E4DCC6] shadow-md hover:shadow-xl transition-shadow"
              >
                <img
                  src={slide.src}
                  alt={slide.alt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto block"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#EDF2E1] rounded-[2rem] p-6 text-center border border-[#E4DCC6]">
          <p className="text-gray-700 text-sm leading-relaxed">
            <strong className="text-[#4E6327]">The Willow Village</strong> — Montessori and therapy centre in Karachi.
            Founder: Urooj Shahzad. Timings: 9:00 AM – 9:00 PM. Email:{" "}
            <strong className="text-[#4E6327]">thewillovillage@gmail.com</strong>
          </p>
        </div>
      </div>
    </div>
  );
}
