import { BookOpen, ClipboardList, FileText, GraduationCap, Hand, Heart, Mail, MapPin, MessageCircle, Phone, Wallet } from "lucide-react";
import { PageHero, Eyebrow } from "../components/design";

export function Admissions() {
  return (
    <div className="pt-[72px] min-h-screen bg-[#F7F4EC]">
      <PageHero
        eyebrow="Join The Willow Village"
        title="Admissions"
        subtitle="Begin your child's journey at The Willow Village"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-20">

        {/* ── Both Banners Side by Side ── */}
        <section>
          <Eyebrow>Now Enrolling</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-bold text-[#4E6327] tracking-tight mb-8">Admissions Open</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="img-zoom rounded-[2rem] overflow-hidden shadow-xl border border-[#E4DCC6] hover:shadow-2xl transition-shadow">
              <img src="/montessori-admission.webp" alt="Montessori Admission" loading="lazy" decoding="async" className="w-full h-full object-cover" />
            </div>
            <div className="img-zoom rounded-[2rem] overflow-hidden shadow-xl border border-[#E4DCC6] hover:shadow-2xl transition-shadow">
              <img src="/admissionbanner.webp" alt="Admission Open — The Willow Village" loading="lazy" decoding="async" className="w-full h-full object-cover" />
            </div>
          </div>
          <div className="mt-8 text-center">
            <a href="/admissions/apply" className="inline-block bg-gradient-to-r from-[#6FA83C] to-[#4E6327] text-white font-bold px-10 py-3.5 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all text-base">
              Apply Now →
            </a>
          </div>
        </section>

        {/* ── Montessori Admission Section ── */}
        <section>
          <Eyebrow>Start Early</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-bold text-[#4E6327] tracking-tight mb-8">Montessori Admission</h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Image */}
            <div className="img-zoom relative rounded-[2rem] overflow-hidden shadow-xl border border-[#E4DCC6] min-h-[320px]">
              <img
                loading="lazy"
                decoding="async"
                src="/montessori-admission.webp"
                alt="Montessori Admission — The Willow Village"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>

            {/* Info */}
            <div className="space-y-5">
              <div className="bg-gradient-to-br from-[#4E6327] to-[#6FA83C] rounded-3xl p-7 shadow-lg text-white">
                <h3 className="text-lg font-bold text-white/85 mb-1">Age Group</h3>
                <p className="text-4xl font-bold">2.5 – 6 Years</p>
              </div>

              <div className="bg-white rounded-3xl p-7 shadow-md border border-[#E4DCC6]">
                <h3 className="text-xl font-bold text-[#4E6327] mb-3">Why Montessori?</h3>
                <p className="text-gray-600 leading-relaxed">
                  Give your child the foundation for a lifetime of success. In our nurturing and
                  stimulating environment, every learning moment is designed to spark curiosity,
                  build independence, and develop a lifelong love of learning.
                </p>
              </div>

              <div className="bg-white rounded-3xl p-7 shadow-md border border-[#E4DCC6]">
                <h3 className="text-xl font-bold text-[#4E6327] mb-4">What We Offer</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { icon: Hand, label: "Hands-On Learning", color: "#6FA83C" },
                    { icon: Heart, label: "Caring Teachers", color: "#EF7D5C" },
                    { icon: BookOpen, label: "Engaging Curriculum", color: "#45A5C9" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-center gap-2.5 bg-[#F7F4EC] rounded-2xl px-3.5 py-3">
                      <item.icon className="w-5 h-5 shrink-0" style={{ color: item.color }} />
                      <span className="text-sm font-semibold text-[#4E6327]">{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <a
                href="/admissions/apply"
                className="block text-center bg-gradient-to-r from-[#6FA83C] to-[#4E6327] text-white font-bold py-3.5 px-8 rounded-full shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all text-base"
              >
                Apply for Montessori
              </a>
            </div>
          </div>
        </section>

        {/* ── Admissions Overview ── */}
        <section>
          <Eyebrow>Programs & Services</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-bold text-[#4E6327] tracking-tight mb-8">Admissions Overview</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              { icon: GraduationCap, color: "#6FA83C", title: "Montessori Program", age: "Ages 2.5 – 6", desc: "A child-led learning environment fostering independence, creativity, and a love for learning through hands-on activities.", link: "/admissions/apply" },
              { icon: Heart, color: "#45A5C9", title: "Special Support Program", age: "Ages 3 – 12", desc: "Personalized learning plans for children with learning differences including ADHD, mild autism, speech delay, and slow learners.", link: "/admissions/apply" },
              { icon: MessageCircle, color: "#2FB3A3", title: "Speech Therapy", age: "All Ages", desc: "Professional speech-language therapy for children with speech delays, articulation issues, and language development challenges.", link: "/admissions/apply" },
              { icon: Hand, color: "#F5A623", title: "Occupational Therapy", age: "All Ages", desc: "Helping children develop fine motor skills, sensory processing, and daily life skills through structured therapy sessions.", link: "/admissions/apply" },
            ].map((item) => (
              <div key={item.title} className="card-lift bg-white rounded-3xl p-7 shadow-md border border-[#E4DCC6] hover:shadow-xl transition-shadow overflow-hidden">
                <div aria-hidden className="h-1.5 -mx-7 -mt-7 mb-6" style={{ backgroundColor: item.color }} />
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: `${item.color}1f` }}
                >
                  <item.icon className="w-6 h-6" style={{ color: item.color }} />
                </div>
                <h3 className="text-lg font-bold text-[#4E6327] mb-2">{item.title}</h3>
                <span className="inline-block bg-[#EDF2E1] text-[#4E6327] text-xs font-bold px-3 py-1 rounded-full mb-3">{item.age}</span>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">{item.desc}</p>
                <a href={item.link} className="text-[#6FA83C] text-sm font-bold hover:underline">Apply Now →</a>
              </div>
            ))}
          </div>
        </section>

        {/* ── Quick Links ── */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {[
            { icon: ClipboardList, label: "Requirements", link: "/admissions/requirements" },
            { icon: Wallet, label: "Fees & Scholarships", link: "/admissions/fees" },
            { icon: FileText, label: "Apply Now", link: "/admissions/apply" },
          ].map((item) => (
            <a
              key={item.label}
              href={item.link}
              className="group bg-gradient-to-br from-[#6FA83C] to-[#4E6327] text-white text-center font-bold py-6 rounded-3xl shadow-lg hover:shadow-2xl hover:scale-[1.03] transition-all text-base flex items-center justify-center gap-3"
            >
              <item.icon className="w-6 h-6" />
              {item.label}
            </a>
          ))}
        </section>

        {/* ── Contact ── */}
        <section className="relative overflow-hidden bg-[#2C3D1C] rounded-[2rem] p-8 md:p-10 text-center shadow-xl">
          <div aria-hidden className="h-1.5 absolute top-0 inset-x-0 bg-gradient-to-r from-[#6FA83C] via-[#F5A623] to-[#EF7D5C]" />
          <h2 className="text-2xl md:text-3xl font-bold text-[#F1E7CE] mb-6">Have Questions?</h2>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-10 text-white/90">
            <p className="flex items-center gap-2.5">
              <Phone className="w-5 h-5 text-[#9DBE6B]" /> +92-322-0277871
            </p>
            <p className="flex items-center gap-2.5">
              <Mail className="w-5 h-5 text-[#9DBE6B]" /> thewillovillage@gmail.com
            </p>
            <p className="flex items-center gap-2.5">
              <MapPin className="w-5 h-5 text-[#9DBE6B] shrink-0" /> House# B, 8, Federal B Area Block 12 Gulberg Town, Karachi, 75950
            </p>
          </div>
        </section>

      </div>
    </div>
  );
}
