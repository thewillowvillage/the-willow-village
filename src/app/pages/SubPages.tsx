import { useState } from "react";
import { BadgeCheck, Cake, ClipboardList, FileText, Flag, Globe, GraduationCap, Info, Laptop, Mail, Palette, Phone, School, Smartphone, Sun, Trophy, Users, Brain } from "lucide-react";
import { PageHero, Eyebrow } from "../components/design";

export function ApplyNow() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const form = e.currentTarget;
    await fetch("https://formspree.io/f/mwvnwdry", {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" },
    });
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <div className="pt-[72px] min-h-screen bg-[#F7F4EC]">
      <PageHero
        eyebrow="Admissions"
        title="Apply Now"
        subtitle="Take the first step toward your child's brighter future"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-8 items-start">
          {/* Form card */}
          <div className="bg-white rounded-[2rem] p-7 md:p-9 shadow-xl border border-[#E4DCC6]">

            {submitted ? (
              /* ── Thank You Message ── */
              <div className="text-center py-10">
                <div className="w-20 h-20 mx-auto mb-6 bg-[#6FA83C]/15 rounded-full flex items-center justify-center">
                  <BadgeCheck className="w-10 h-10 text-[#6FA83C]" />
                </div>
                <h3 className="text-2xl font-bold text-[#4E6327] mb-3">
                  Application Submitted!
                </h3>
                <p className="text-gray-600 leading-relaxed max-w-md mx-auto mb-6">
                  Thank you for applying to The Willow Village! Our admissions team will
                  review your application and contact you within <strong>2 business days</strong>.
                </p>
                <div className="bg-[#F7F4EC] rounded-2xl p-5 text-sm text-gray-600 mb-6 space-y-1.5">
                  <p className="flex items-center justify-center gap-2"><Phone className="w-4 h-4 text-[#6FA83C]" /> <strong>+92-322-0277871</strong></p>
                  <p className="flex items-center justify-center gap-2"><Mail className="w-4 h-4 text-[#6FA83C]" /> <strong>thewillovillage@gmail.com</strong></p>
                </div>
                <button
                  onClick={() => setSubmitted(false)}
                  className="bg-[#6FA83C] text-white font-semibold px-8 py-3 rounded-full hover:bg-[#4E6327] transition-colors"
                >
                  Submit Another Application
                </button>
              </div>
            ) : (
              /* ── Application Form ── */
              <>
                <h2 className="text-2xl font-bold text-[#4E6327] mb-2">
                  Enrollment Application Form
                </h2>
                <p className="text-gray-500 text-sm mb-7">
                  Fill out the form below and our admissions team will contact you within 2 business days.
                </p>

                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Child Info */}
                  <div className="bg-[#F7F4EC] rounded-2xl p-5 space-y-4 border border-[#E4DCC6]/70">
                    <h3 className="font-bold text-[#4E6327] text-sm uppercase tracking-wide">Child Information</h3>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Child's Full Name *</label>
                      <input name="child_name" type="text" required className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#6FA83C] bg-white" placeholder="Enter child's full name" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Date of Birth *</label>
                      <input name="date_of_birth" type="date" required className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#6FA83C] bg-white" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Gender</label>
                      <select name="gender" className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#6FA83C] bg-white">
                        <option value="">Select gender</option>
                        <option>Male</option>
                        <option>Female</option>
                      </select>
                    </div>
                  </div>

                  {/* Parent Info */}
                  <div className="bg-[#F7F4EC] rounded-2xl p-5 space-y-4 border border-[#E4DCC6]/70">
                    <h3 className="font-bold text-[#4E6327] text-sm uppercase tracking-wide">Parent / Guardian Information</h3>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Parent / Guardian Name *</label>
                      <input name="parent_name" type="text" required className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#6FA83C] bg-white" placeholder="Enter full name" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Contact Number *</label>
                      <input name="phone" type="tel" required className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#6FA83C] bg-white" placeholder="e.g. 0312 1234567" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Email Address *</label>
                      <input name="email" type="email" required className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#6FA83C] bg-white" placeholder="example@email.com" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Home Address</label>
                      <input name="address" type="text" className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#6FA83C] bg-white" placeholder="Street, Area, Karachi" />
                    </div>
                  </div>

                  {/* Program */}
                  <div className="bg-[#F7F4EC] rounded-2xl p-5 space-y-4 border border-[#E4DCC6]/70">
                    <h3 className="font-bold text-[#4E6327] text-sm uppercase tracking-wide">Program Details</h3>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Program of Interest *</label>
                      <select name="program" required className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#6FA83C] bg-white">
                        <option value="">Select a program</option>
                        <option>Montessori Program (Ages 2.5–6)</option>
                        <option>Special Support Program (Ages 3–12)</option>
                        <option>Speech Therapy</option>
                        <option>Occupational Therapy</option>
                        <option>Behavioral Therapy</option>
                        <option>Multiple Services</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Any Special Needs or Concerns? <span className="text-gray-400">(Optional)</span>
                      </label>
                      <textarea name="special_needs" rows={3} className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#6FA83C] resize-none bg-white" placeholder="Briefly describe your child's needs or any concerns..." />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-[#6FA83C] to-[#4E6327] text-white font-bold py-4 rounded-full shadow-lg hover:shadow-xl hover:scale-[1.01] transition-all text-base disabled:opacity-60 disabled:cursor-not-allowed"
                  >
                    {loading ? "Submitting..." : "Submit Application"}
                  </button>
                </form>
              </>
            )}
          </div>

          {/* Sticky side summary */}
          <aside className="sticky-summary space-y-6">
            <div className="relative overflow-hidden bg-[#2C3D1C] rounded-[2rem] p-7 md:p-8 text-white shadow-xl">
              <div aria-hidden className="h-1.5 absolute top-0 inset-x-0 bg-gradient-to-r from-[#6FA83C] via-[#F5A623] to-[#EF7D5C]" />
              <h2 className="text-xl font-bold text-[#F1E7CE] mb-4">Prefer to contact us directly?</h2>
              <p className="text-white/90 leading-relaxed text-sm mb-6">
                Call <strong className="text-white">+92 322 0277871</strong> or email{" "}
                <strong className="text-white">thewillovillage@gmail.com</strong>
              </p>
              <div className="space-y-3.5 text-sm">
                <p className="flex items-center gap-3">
                  <span className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center shrink-0"><Phone className="w-4 h-4 text-[#9DBE6B]" /></span>
                  +92 322 0277871
                </p>
                <p className="flex items-center gap-3 break-all">
                  <span className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center shrink-0"><Mail className="w-4 h-4 text-[#9DBE6B]" /></span>
                  thewillovillage@gmail.com
                </p>
              </div>
            </div>
            <div className="bg-white rounded-[2rem] p-7 shadow-lg border border-[#E4DCC6]">
              <h2 className="text-lg font-bold text-[#4E6327] mb-4">School Hours</h2>
              <p className="text-gray-700 font-medium mb-4">Monday - Friday: 9:00 AM - 9:00 PM</p>
              <p className="text-gray-600 text-sm leading-relaxed">
                House# B, 8, Federal B Area Block 12 Gulberg Town, Karachi, 75950
              </p>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export function Requirements() {
  const sections = [
    {
      icon: Cake,
      color: "#EF7D5C",
      title: "Age Requirements",
      items: [
        "Montessori Program: Ages 2.5 – 6 years",
        "Special Support Program: Ages 3 – 12 years",
        "Therapy Services: All ages welcome",
      ],
    },
    {
      icon: FileText,
      color: "#45A5C9",
      title: "Required Documents",
      items: [
        "Child's birth certificate (original + 1 copy)",
        "Recent passport-size photographs (x4)",
        "Parent/Guardian CNIC copy",
        "Previous school records or report cards (if applicable)",
        "Medical or psychological assessment reports (if available)",
        "Vaccination record / health card",
      ],
    },
    {
      icon: ClipboardList,
      color: "#6FA83C",
      title: "Admission Process",
      items: [
        "Step 1: Submit the online application form",
        "Step 2: Receive confirmation and schedule a school visit",
        "Step 3: Initial assessment with our education and therapy team",
        "Step 4: Review of assessment results with parents",
        "Step 5: Enrollment confirmation and fee payment",
        "Step 6: Welcome orientation for child and family",
      ],
    },
    {
      icon: Info,
      color: "#F5A623",
      title: "Important Notes",
      items: [
        "Admission is open throughout the year subject to seat availability",
        "A trial period of 2 weeks is offered for new students",
        "All assessments are conducted by certified professionals",
        "We welcome children of all abilities and learning styles",
      ],
    },
  ];

  return (
    <div className="pt-[72px] min-h-screen bg-[#F7F4EC]">
      <PageHero
        eyebrow="Before You Apply"
        title="Admission Requirements"
        subtitle="Everything you need to know before enrolling your child"
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
          {sections.map((section) => (
            <div key={section.title} className="card-lift bg-white rounded-[2rem] p-7 md:p-8 shadow-lg border border-[#E4DCC6] overflow-hidden">
              <div aria-hidden className="h-1.5 -mx-7 md:-mx-8 -mt-7 md:-mt-8 mb-6" style={{ backgroundColor: section.color }} />
              <div className="flex items-center gap-4 mb-5">
                <div
                  className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                  style={{ backgroundColor: `${section.color}1f` }}
                >
                  <section.icon className="w-6 h-6" style={{ color: section.color }} />
                </div>
                <h2 className="text-xl md:text-2xl font-bold text-[#4E6327]">{section.title}</h2>
              </div>
              <ul className="space-y-2.5">
                {section.items.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-gray-700 text-[15px] leading-relaxed">
                    <span className="font-bold mt-0.5 shrink-0" style={{ color: section.color }}>✓</span> {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="relative overflow-hidden bg-gradient-to-r from-[#6FA83C] via-[#2FB3A3] to-[#4E6327] animated-gradient rounded-[2rem] p-8 md:p-10 text-white text-center shadow-xl">
          <div aria-hidden className="pattern-dots absolute inset-0 opacity-40" />
          <div className="relative">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">Ready to Enroll?</h2>
            <p className="text-white/90 mb-6">Our admissions team is here to guide you through every step of the process.</p>
            <a href="/admissions/apply" className="inline-block bg-white text-[#4E6327] font-bold px-9 py-3.5 rounded-full shadow-lg hover:bg-[#E4DCC6] hover:scale-105 transition-all">Apply Now</a>
          </div>
        </div>
      </div>
    </div>
  );
}

export function FeesAndScholarships() {
  const fees = [
    { program: "Admission Fees", fee: "PKR 10,000", period: "one-time", note: "To enroll a child at The Willow Village", color: "#6FA83C" },
    { program: "Inclusive Montessori Program (Without Therapy Sessions)", fee: "PKR 10,000", period: "per month", note: "Includes all learning materials & activities", color: "#45A5C9" },
    { program: "Inclusive Montessori Program (With Therapy Sessions)", fee: "PKR 20,000", period: "per month", note: "Includes ILP, one-on-one sessions & group therapy", color: "#2FB3A3" },
    { program: "Stationery", fee: "PKR 6,500", period: "per-child", note: "Initial Stationery fee:(one-time) per year", color: "#F5A623" },
  ];

  return (
    <div className="pt-[72px] min-h-screen bg-[#F7F4EC]">
      <PageHero
        eyebrow="Transparent Pricing"
        title="Fees & Scholarships"
        subtitle="Transparent pricing and financial support for every family"
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-12">
        <div>
          <Eyebrow>Program Fees</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-bold text-[#4E6327] tracking-tight mb-8">Program Fees</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {fees.map((item) => (
              <div key={item.program} className="card-lift bg-white rounded-[2rem] p-7 shadow-lg border border-[#E4DCC6] overflow-hidden">
                <div aria-hidden className="h-1.5 -mx-7 -mt-7 mb-6" style={{ backgroundColor: item.color }} />
                <h3 className="font-bold text-[#4E6327] text-base mb-3 leading-snug">{item.program}</h3>
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-4xl font-bold" style={{ color: item.color }}>{item.fee}</span>
                  <span className="text-gray-400 text-sm font-medium">{item.period}</span>
                </div>
                <p className="text-gray-500 text-sm">{item.note}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-6 items-stretch">
          <div className="bg-white rounded-[2rem] p-8 shadow-lg border border-[#E4DCC6]">
            <h2 className="text-2xl font-bold text-[#4E6327] mb-5">What's Included</h2>
            <ul className="space-y-3">
              {[
                "All learning materials and classroom supplies",
                "Monthly progress reports for parents",
                "Parent-teacher meetings every term",
                "Access to school events and community activities",
                "Free initial consultation with our education team",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-gray-700 text-[15px] leading-relaxed">
                  <span className="text-[#6FA83C] font-bold shrink-0">✓</span> {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative overflow-hidden bg-gradient-to-br from-[#6FA83C] to-[#42581F] rounded-[2rem] p-8 text-white shadow-xl">
            <div aria-hidden className="pattern-dots absolute inset-0 opacity-40" />
            <div className="relative">
              <div className="flex items-center gap-3 mb-4">
                <GraduationCap className="w-8 h-8 text-[#F1E7CE]" />
                <h2 className="text-2xl font-bold">Scholarship Program</h2>
              </div>
              <p className="text-white/90 mb-4 leading-relaxed">We firmly believe that financial constraints should never prevent a child from receiving the education and care they deserve. The Willow Village offers need-based scholarships and sibling discounts for qualifying families.</p>
              <ul className="space-y-1.5 mb-7 text-white/90 text-sm">
                <li>✓ Need-based fee waivers (up to 50%)</li>
                <li>✓ Sibling discount: 15% off second child's fees</li>
                <li>✓ Installment payment plans available</li>
              </ul>
              <a href="/contact" className="inline-block bg-white text-[#4E6327] font-bold px-8 py-3.5 rounded-full shadow-lg hover:bg-[#E4DCC6] hover:scale-105 transition-all">Apply for Scholarship</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ExpansionPlans() {
  const plans = [
    { year: "2026", icon: Laptop, color: "#45A5C9", title: "Digital Learning Center", desc: "Launching a state-of-the-art digital classroom with interactive smart boards, assistive technology for children with special needs, and a dedicated online learning portal for remote students." },
    { year: "2026-DEC", icon: School, color: "#6FA83C", title: "Second Campus — DHA, Karachi", desc: "We are actively scouting locations in DHA Phase 6 to open our second campus, designed to serve families in the southern areas of Karachi. The new campus will have expanded therapy suites, a sensory room, and an outdoor Montessori play area." },
    { year: "2027", icon: Globe, color: "#2FB3A3", title: "Online Therapy Services", desc: "Extending our therapy services to families outside Karachi through secure, professional online sessions for speech therapy, behavioral therapy, and parent counseling." },
    { year: "2027", icon: Flag, color: "#F5A623", title: "National Expansion — Lahore & Islamabad", desc: "With a proven model in Karachi, we plan to franchise The Willow Village concept to Lahore and Islamabad, bringing our approach to inclusive education to every major city in Pakistan." },
  ];

  return (
    <div className="pt-[72px] min-h-screen bg-[#F7F4EC]">
      <PageHero
        eyebrow="Future Goals"
        title="Expansion Plans"
        subtitle="Our roadmap to reaching more children across Pakistan"
      />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10">
        <div className="bg-white rounded-[2rem] p-8 md:p-10 shadow-lg border border-[#E4DCC6]">
          <Eyebrow>Why We Grow</Eyebrow>
          <h2 className="text-2xl md:text-3xl font-bold text-[#4E6327] mb-4">Why We're Expanding</h2>
          <p className="text-gray-700 leading-relaxed text-lg">The demand for inclusive, high-quality education in Karachi — and across Pakistan — far exceeds the current supply. Thousands of children with learning differences have nowhere to go. Our expansion is our commitment to change that.</p>
        </div>

        {/* Vertical timeline */}
        <div className="relative">
          <div aria-hidden className="absolute left-7 md:left-1/2 top-2 bottom-2 w-0.5 -translate-x-1/2 bg-gradient-to-b from-[#6FA83C] via-[#2FB3A3] to-[#F5A623]" />
          <div className="space-y-8">
            {plans.map((item, index) => (
              <div key={item.title} className="relative md:grid md:grid-cols-2 md:gap-14">
                <span
                  aria-hidden
                  className="absolute left-7 md:left-1/2 top-8 -translate-x-1/2 w-14 h-14 rounded-full border-4 border-[#F7F4EC] shadow-lg flex items-center justify-center z-10"
                  style={{ backgroundColor: item.color }}
                >
                  <item.icon className="w-6 h-6 text-white" />
                </span>
                <div className={`ml-24 md:ml-0 ${index % 2 === 0 ? "md:col-start-1" : "md:col-start-2"} bg-white rounded-[2rem] p-7 shadow-lg border border-[#E4DCC6] card-lift`}>
                  <span
                    className="inline-block text-white text-xs font-bold px-3.5 py-1.5 rounded-full mb-3"
                    style={{ backgroundColor: item.color }}
                  >
                    {item.year}
                  </span>
                  <h3 className="font-bold text-[#4E6327] text-xl mb-2">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-[#E4DCC6] rounded-[2rem] p-7 text-center">
          <p className="text-gray-700 font-medium">Interested in partnering with us on our expansion? <a href="/contact" className="text-[#6FA83C] font-bold underline">Get in touch →</a></p>
        </div>
      </div>
    </div>
  );
}

export function UpcomingPrograms() {
  const items = [
    { icon: Palette, color: "#EF7D5C", title: "After-School Enrichment", desc: "Art, music, STEM, and life skills activities for ages 5–10. Designed to complement formal education with creative and practical experiences." },
    { icon: Users, color: "#45A5C9", title: "Parent Training Workshops", desc: "Monthly workshops to equip parents with tools, strategies, and emotional support for raising children with learning differences." },
    { icon: Sun, color: "#F5A623", title: "Summer Learning Camp", desc: "A fun-filled summer program combining Montessori-inspired activities, therapy sessions, and recreational outings for all children." },
    { icon: Brain, color: "#2FB3A3", title: "Cognitive Development Program", desc: "A specialized program for children with memory, attention, and executive function challenges, incorporating the latest cognitive training techniques." },
    { icon: Smartphone, color: "#7FB069", title: "Online Therapy Sessions", desc: "Professional speech, behavioral, and occupational therapy delivered securely online — accessible to families anywhere in Pakistan." },
    { icon: Trophy, color: "#C05B74", title: "Inclusive Sports Program", desc: "An adaptive sports and physical activity program designed to build confidence, teamwork, and motor skills in children of all abilities." },
  ];

  return (
    <div className="pt-[72px] min-h-screen bg-[#F7F4EC]">
      <PageHero
        eyebrow="Future Goals"
        title="Upcoming Programs"
        subtitle="Exciting new offerings coming soon to The Willow Village"
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <div key={item.title} className="card-lift bg-white rounded-[2rem] p-7 shadow-lg border border-[#E4DCC6] overflow-hidden">
              <div aria-hidden className="h-1.5 -mx-7 -mt-7 mb-6" style={{ backgroundColor: item.color }} />
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
                style={{ backgroundColor: `${item.color}1f` }}
              >
                <item.icon className="w-6 h-6" style={{ color: item.color }} />
              </div>
              <h3 className="font-bold text-[#4E6327] text-lg mb-2">{item.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
        <div className="relative overflow-hidden bg-gradient-to-r from-[#6FA83C] via-[#2FB3A3] to-[#4E6327] animated-gradient rounded-[2rem] p-8 md:p-10 text-white text-center shadow-xl">
          <div aria-hidden className="pattern-dots absolute inset-0 opacity-40" />
          <div className="relative">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">Stay Updated</h2>
            <p className="text-white/90 mb-6">Be the first to know when new programs launch. Contact us to join our notification list.</p>
            <a href="/contact" className="inline-block bg-white text-[#4E6327] font-bold px-9 py-3.5 rounded-full shadow-lg hover:bg-[#E4DCC6] hover:scale-105 transition-all">Notify Me</a>
          </div>
        </div>
      </div>
    </div>
  );
}
