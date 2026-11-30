import { BadgeCheck, CalendarHeart, HandHeart, Images, Megaphone, Users } from "lucide-react";
import { PageHero, Eyebrow } from "../components/design";

export function OurStory() {
  const journey = [
    { year: "2025 MAR", event: "Founded with one Montessori classroom and 12 students" },
    { year: "2025 MAY", event: "Launched Special Support Program for children with learning differences" },
    { year: "2025 JULY", event: "Added Speech Therapy and Occupational Therapy services" },
    { year: "2025 NOV", event: "Introduced behavioral therapy and psychotherapy services" },
    { year: "2026 JAN", event: "Expanded to a larger campus to serve more families" },
    { year: "2026 FEB", event: "Partnered with national organizations for inclusive education" },
  ];

  return (
    <div className="pt-[72px] min-h-screen bg-[#F7F4EC]">
      <PageHero
        eyebrow="About The Willow Village"
        title="Our Story"
        subtitle="How a dream to serve every child became The Willow Village"
      />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-[2rem] p-8 md:p-10 shadow-lg border border-[#E4DCC6]">
            <Eyebrow>The Beginning</Eyebrow>
            <h2 className="text-2xl md:text-3xl font-bold text-[#4E6327] mb-4">How It All Began</h2>
            <p className="text-gray-700 leading-relaxed mb-4">The Willow Village was born from a mother's frustration and a teacher's determination. Our founder, after years of watching children with unique learning needs being left behind in traditional classrooms, decided to create a space where <strong>every child is seen, heard, and celebrated.</strong></p>
            <p className="text-gray-700 leading-relaxed">Starting with just a small classroom in Federal B Area, Karachi, we welcomed our first group of students with open arms and a simple promise — no child would ever feel "less than" within these walls.</p>
          </div>
          <div className="bg-white rounded-[2rem] p-8 md:p-10 shadow-lg border border-[#E4DCC6]">
            <Eyebrow color="#2FB3A3">The Journey So Far</Eyebrow>
            <h2 className="text-2xl md:text-3xl font-bold text-[#4E6327] mb-4">Growing Together</h2>
            <p className="text-gray-700 leading-relaxed mb-4">Word spread quickly among Karachi families searching for an inclusive, nurturing environment. What began as a Montessori classroom soon expanded to include a Special Support Program, therapy services, and a dedicated team of educators and therapists.</p>
            <p className="text-gray-700 leading-relaxed">Today, The Willow Village serves children aged 2.5 to 15 years, offering Montessori education, individualized learning plans, speech therapy, occupational therapy, behavioral therapy, and much more — all under one roof.</p>
          </div>
        </div>

        {/* Journey timeline */}
        <div className="bg-white rounded-[2rem] p-8 md:p-10 shadow-lg border border-[#E4DCC6]">
          <Eyebrow>Milestones</Eyebrow>
          <h2 className="text-2xl md:text-3xl font-bold text-[#4E6327] mb-8">Our Journey</h2>
          <div className="relative">
            <div aria-hidden className="absolute left-[7px] top-2 bottom-2 w-0.5 bg-gradient-to-b from-[#6FA83C] via-[#2FB3A3] to-[#F5A623]" />
            <div className="space-y-7">
              {journey.map((item) => (
                <div key={item.year} className="relative flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 pl-10">
                  <span aria-hidden className="absolute left-0 top-1.5 w-4 h-4 rounded-full bg-[#6FA83C] border-[3px] border-[#EDF2E1] shadow" />
                  <span className="shrink-0 w-fit bg-[#4E6327] text-white text-xs font-bold rounded-full px-4 py-1.5 tracking-wide">{item.year}</span>
                  <p className="text-gray-700 leading-relaxed">{item.event}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="relative overflow-hidden bg-gradient-to-r from-[#6FA83C] via-[#2FB3A3] to-[#4E6327] animated-gradient rounded-[2rem] p-10 text-white text-center shadow-xl">
          <div aria-hidden className="pattern-dots absolute inset-0 opacity-40" />
          <div className="relative">
            <p className="text-2xl md:text-3xl font-bold italic mb-2">"Where Learning Meets Individual Care."</p>
            <p className="text-white/80">— The Willow Village</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function OurTeam() {
  const team: { name: string; role: string; bio: string; image: string; initials?: string }[] = [
    { name: "Shahzad Akhter", role: "Director", bio: "", image: "/shahzad-akhter.webp", initials: "SA" },
    { name: "Ms. Urooj Shahzad", role: "CEO & Founder", bio: "Ms. Urooj Shahzad is the CEO and Founder of The Willow Village. Through her vision and leadership, she has built a compassionate, inclusive, and child-centered environment focused on development, independence, and well-being.", image: "/urooj-shahzad.jpg" },
    { name: "Ms. Urooj Anees", role: "Administrative Officer", bio: "Ms. Urooj Anees supports employee coordination, recruitment, staff support, and smooth workplace operations, and also serves as a remedial therapist and Academic Coordinator. Her people-focused approach helps maintain a positive and professional work environment.", image: "/hr-msurooj.webp" },
    { name: "Ms. Amna Qamar", role: "Clinical/Therapy Coordinator", bio: "Ms. Amna Qamar supports children’s emotional, behavioural, and social development through a compassionate and individualized approach that builds confidence and essential life skills.", image: "/msamnaqamar.webp" },
    { name: "Sir Manzar Abbas Naqvi", role: "Clinical/Therapy Coordinator (Afternoon)", bio: "Sir Manzar Abbas supports children through behaviour therapy with a commitment to professional, compassionate, and individualized care that helps individuals work toward their developmental goals.", image: "/sirmazhernaqvi.webp" },
    { name: "Syed Naushad Shaukat", role: "Head of Speech Department", bio: "Syed Naushad Shaukat supports individuals in developing effective communication and speech skills through compassionate, individualized care and a patient-centered approach.", image: "/sirnaushad.webp" },
    { name: "Ms. Maliha Sajid", role: "Head of Occupational Therapy", bio: "Ms. Maliha Sajid holds a Doctor of Occupational Therapy degree from Ziauddin University and is currently pursuing an MBA in Healthcare Management. She brings valuable expertise in evidence-based care and research.", image: "/maliha-sajid.jpg" },
    { name: "Ms. Hania Afzal", role: "Behavior Therapist", bio: "Ms. Hania Afzal is the Behavior Therapist at The Willow Village, supporting children with compassionate, individualized care.", image: "/hania-afzal.webp" },
    { name: "Sir Mustafa Ghazanfar", role: "Occupational Therapist", bio: "Sir Mustafa Ghazanfar supports functional development, independence, and overall well-being through a patient-centered approach. His commitment and compassion make him a valuable member of the occupational therapy team.", image: "/sirmustufa.webp" },
    { name: "Ms. Muskan Zuberi", role: "Speech Therapist", bio: "Ms. Muskan Zuberi is the Speech Therapist at The Willow Village, supporting children with compassionate, individualized care.", image: "", initials: "MZ" },
  ];

  const [director, founder, ...members] = team;

  const renderCard = (member: (typeof team)[number]) => (
    <div key={member.name} className="card-lift bg-white rounded-[2rem] p-6 shadow-lg border border-[#E4DCC6] hover:shadow-xl transition-shadow">
      {member.image ? (
        <div className="img-zoom rounded-3xl mb-5">
          <img src={member.image} alt={member.name} loading="lazy" decoding="async" className="w-full aspect-[4/5] object-cover" />
        </div>
      ) : (
        <div className="w-full aspect-[4/5] rounded-3xl mb-5 bg-gradient-to-br from-[#EDF2E1] to-[#E4DCC6] flex items-center justify-center">
          <span className="text-6xl font-bold text-[#4E6327]">{member.initials ?? ""}</span>
        </div>
      )}
      <h3 className="text-lg font-bold text-[#4E6327]">{member.name}</h3>
      <p className="inline-block bg-[#F7F4EC] border border-[#E4DCC6] text-[#A67C52] text-xs font-bold px-3 py-1 rounded-full mt-1.5 mb-3">{member.role}</p>
      <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
    </div>
  );

  return (
    <div className="pt-[72px] min-h-screen bg-[#F7F4EC]">
      <PageHero
        eyebrow="Meet The Team"
        title="Our Team"
        subtitle="Passionate professionals dedicated to every child's growth"
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Director — first in the hierarchy */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {renderCard(director)}
        </div>

        {/* Featured founder card */}
        <div className="bg-white rounded-[2.5rem] shadow-xl border border-[#E4DCC6] overflow-hidden grid grid-cols-1 md:grid-cols-[0.85fr_1.15fr] mb-10">
          <div className="img-zoom relative min-h-[320px]">
            <img src={founder.image} alt={founder.name} className="absolute inset-0 w-full h-full object-cover object-top" />
          </div>
          <div className="p-8 md:p-12 flex flex-col justify-center">
            <Eyebrow>Leadership</Eyebrow>
            <h2 className="text-3xl md:text-4xl font-bold text-[#4E6327] tracking-tight mb-2">{founder.name}</h2>
            <p className="inline-block w-fit bg-[#EDF2E1] text-[#4E6327] text-sm font-bold px-4 py-1.5 rounded-full mb-5">{founder.role}</p>
            <p className="text-gray-600 leading-relaxed text-lg">{founder.bio}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {members.map((member) => renderCard(member))}
        </div>

        <div className="mt-14 relative overflow-hidden bg-[#2C3D1C] rounded-[2rem] p-8 md:p-10 text-center shadow-xl">
          <div aria-hidden className="h-1.5 absolute top-0 inset-x-0 bg-gradient-to-r from-[#6FA83C] via-[#F5A623] to-[#EF7D5C]" />
          <h2 className="text-2xl md:text-3xl font-bold text-[#F1E7CE] mb-2">Join Our Team</h2>
          <p className="text-white/80 mb-6">We're always looking for passionate educators and therapists to join The Willow Village family.</p>
          <a href="/contact" className="inline-block bg-gradient-to-r from-[#6FA83C] to-[#4E6327] text-white font-bold px-9 py-3.5 rounded-full shadow-lg hover:scale-105 transition-all">Get in Touch</a>
        </div>
      </div>
    </div>
  );
}

export function OurMission() {
  const values = [
    { value: "Inclusion", desc: "Every child belongs here, no exceptions.", icon: "🤝", color: "#6FA83C" },
    { value: "Compassion", desc: "We lead with empathy in everything we do.", icon: "💚", color: "#EF7D5C" },
    { value: "Excellence", desc: "We hold ourselves to the highest standards of education and care.", icon: "⭐", color: "#F5A623" },
    { value: "Respect", desc: "Every child, family, and team member is treated with dignity.", icon: "🙏", color: "#45A5C9" },
    { value: "Innovation", desc: "We constantly evolve our methods to serve children better.", icon: "💡", color: "#2FB3A3" },
    { value: "Family", desc: "We partner with parents as essential members of every child's journey.", icon: "🏡", color: "#7FB069" },
  ];

  return (
    <div className="pt-[72px] min-h-screen bg-[#F7F4EC]">
      <PageHero
        eyebrow="What Drives Us"
        title="Our Mission"
        subtitle="The values and vision that drive everything we do"
      />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="card-lift bg-white rounded-[2rem] p-8 md:p-10 shadow-lg border border-[#E4DCC6] overflow-hidden">
            <div aria-hidden className="h-1.5 -mx-8 md:-mx-10 -mt-8 md:-mt-10 mb-7 bg-[#6FA83C]" />
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 bg-[#6FA83C] rounded-2xl flex items-center justify-center text-white text-lg">🎯</div>
              <h2 className="text-2xl md:text-3xl font-bold text-[#4E6327]">Our Mission</h2>
            </div>
            <p className="text-gray-700 leading-relaxed text-lg">To provide every child with a safe, inclusive, and stimulating learning environment that celebrates their individuality, nurtures their strengths, and empowers them to become independent, confident thinkers — regardless of their learning needs or abilities.</p>
          </div>
          <div className="card-lift bg-white rounded-[2rem] p-8 md:p-10 shadow-lg border border-[#E4DCC6] overflow-hidden">
            <div aria-hidden className="h-1.5 -mx-8 md:-mx-10 -mt-8 md:-mt-10 mb-7 bg-[#2FB3A3]" />
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 bg-[#2FB3A3] rounded-2xl flex items-center justify-center text-white text-lg">🌱</div>
              <h2 className="text-2xl md:text-3xl font-bold text-[#4E6327]">Our Vision</h2>
            </div>
            <p className="text-gray-700 leading-relaxed text-lg">A Pakistan where every child — regardless of ability, background, or learning style — has access to quality, compassionate education and the therapeutic support they need to reach their full potential and contribute meaningfully to society.</p>
          </div>
        </div>

        <div className="bg-white rounded-[2rem] p-8 md:p-10 shadow-lg border border-[#E4DCC6]">
          <Eyebrow>What We Stand For</Eyebrow>
          <h2 className="text-2xl md:text-3xl font-bold text-[#4E6327] mb-7">Our Core Values</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {values.map((item) => (
              <div key={item.value} className="card-lift flex gap-3.5 items-start p-5 bg-[#F7F4EC] rounded-3xl border border-[#E4DCC6]">
                <span className="w-11 h-11 shrink-0 rounded-2xl flex items-center justify-center text-xl" style={{ backgroundColor: `${item.color}1f` }}>{item.icon}</span>
                <div>
                  <h3 className="font-bold text-[#4E6327]">{item.value}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative overflow-hidden bg-gradient-to-r from-[#6FA83C] via-[#2FB3A3] to-[#4E6327] animated-gradient rounded-[2rem] p-8 md:p-10 text-white shadow-xl">
          <div aria-hidden className="pattern-dots absolute inset-0 opacity-40" />
          <div className="relative">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Our Approach</h2>
            <p className="text-white/90 leading-relaxed text-lg">We combine the proven Montessori philosophy with modern therapeutic practices to create a truly holistic learning experience. Every child who walks through our doors receives an individualized plan, a caring team, and a community that roots for their success — every single day.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CommunityService() {
  const autismPamphlets = [
    "/community-service/autismworkshop1.webp",
    "/community-service/autismworkshop2.webp",
    "/community-service/autismworkshop3.webp",
    "/community-service/autismworkshop4.webp",
    "/community-service/autismworkshop5.webp",
    "/community-service/autismworkshop6.webp",

  ];

  const autismWorkshopPhotos = [
    "/community-service/aaaa.webp",
    "/community-service/aacc.webp",
    "/community-service/aadd.webp",
    "/community-service/aaee.webp",
    "/community-service/abab.webp"
  ];

  const workshops = [
    "Parent guidance workshops on supporting children at home",
    "Free awareness camps for early support and intervention",
    "Family empowerment sessions with practical daily routines",
    "Community conversations around inclusion and acceptance"
  ];

  const impact = [
    "Free learning opportunities for parents and caregivers",
    "Guidance for families who need direction but may not know where to begin",
    "A respectful space to ask questions about development, behavior, and learning",
    "Support that connects school, home, and community"
  ];

  return (
    <div className="pt-[72px] min-h-screen bg-[#F7F4EC]">
      <PageHero
        eyebrow="Together We Care"
        title="Community Service"
        subtitle="Together We Care is our community service program for parents, caregivers, and families who want to support and empower their children."
      >
        <div className="mt-8 flex justify-center">
          <span className="inline-flex items-center gap-2.5 bg-white/15 border border-white/30 backdrop-blur-sm rounded-full px-6 py-2.5 font-semibold text-sm">
            <HandHeart className="w-5 h-5" /> Free Workshops and Parent Camps
          </span>
        </div>
      </PageHero>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10">
        <div className="bg-white rounded-[2rem] p-8 md:p-10 shadow-lg border border-[#E4DCC6]">
          <Eyebrow>Together We Care</Eyebrow>
          <h2 className="text-3xl md:text-4xl font-bold text-[#4E6327] tracking-tight mb-4">Free Workshops and Parent Camps</h2>
          <p className="text-gray-700 leading-relaxed text-lg max-w-4xl">
            The Willow Village conducts free workshops and camps for parents to guide them on how to understand, support, and empower their children. These sessions are designed to be practical, warm, and easy to apply at home.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="card-lift bg-white rounded-[2rem] p-8 md:p-10 shadow-lg border border-[#E4DCC6]">
            <div className="w-12 h-12 bg-[#6FA83C]/15 rounded-2xl flex items-center justify-center mb-5">
              <CalendarHeart className="w-7 h-7 text-[#6FA83C]" />
            </div>
            <h2 className="text-2xl font-bold text-[#4E6327] mb-5">Workshops Conducted at The Willow Village</h2>
            <ul className="space-y-4">
              {workshops.map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-700">
                  <BadgeCheck className="w-5 h-5 text-[#6FA83C] mt-1 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="card-lift bg-white rounded-[2rem] p-8 md:p-10 shadow-lg border border-[#E4DCC6]">
            <div className="w-12 h-12 bg-[#A67C52]/15 rounded-2xl flex items-center justify-center mb-5">
              <Users className="w-7 h-7 text-[#A67C52]" />
            </div>
            <h2 className="text-2xl font-bold text-[#4E6327] mb-5">Our Community Impact</h2>
            <ul className="space-y-4">
              {impact.map((item) => (
                <li key={item} className="flex items-start gap-3 text-gray-700">
                  <BadgeCheck className="w-5 h-5 text-[#A67C52] mt-1 flex-shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <section className="bg-white rounded-[2rem] p-6 md:p-10 shadow-lg border border-[#E4DCC6]">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-8">
            <div>
              <div className="w-12 h-12 bg-[#6FA83C]/15 rounded-2xl flex items-center justify-center mb-5">
                <Megaphone className="w-7 h-7 text-[#6FA83C]" />
              </div>
              <Eyebrow>Conducted Workshop</Eyebrow>
              <h2 className="text-3xl md:text-4xl font-bold text-[#4E6327] tracking-tight mb-3">Autism Awareness and Inclusive Workshop</h2>
              <p className="text-gray-700 leading-relaxed max-w-3xl">
                The Willow Village conducted an autism awareness and inclusive workshop to guide families, educators, and community members with expert voices, practical understanding, and compassionate support.
              </p>
            </div>
            <div className="shrink-0 bg-gradient-to-br from-[#6FA83C] to-[#4E6327] text-white rounded-3xl px-6 py-5 text-center shadow-lg">
              <p className="font-bold text-lg leading-tight">21 April, 2026</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              "Expert speaker sessions",
              "Inclusive education guidance",
              "Parent and teacher awareness",
              "Neurodiversity acceptance",
              "Community learning and support",
              "Practical strategies for daily care"
            ].map((item) => (
              <div key={item} className="flex items-start gap-3 bg-[#F7F4EC] rounded-2xl p-4 border border-[#E4DCC6]">
                <BadgeCheck className="w-5 h-5 text-[#6FA83C] mt-1 flex-shrink-0" />
                <span className="text-gray-700">{item}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white rounded-[2rem] p-6 md:p-10 shadow-lg border border-[#E4DCC6]">
          <div className="flex items-center gap-4 mb-7">
            <div className="w-12 h-12 bg-[#A67C52]/15 rounded-2xl flex items-center justify-center shrink-0">
              <Images className="w-7 h-7 text-[#A67C52]" />
            </div>
            <div>
              <Eyebrow>Workshop Pamphlets</Eyebrow>
              <h2 className="text-2xl md:text-3xl font-bold text-[#4E6327]">Speakers and Awareness Posters</h2>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {autismPamphlets.map((src, index) => (
              <div key={src} className="img-zoom bg-[#F7F4EC] rounded-3xl overflow-hidden border border-[#E4DCC6] shadow-sm hover:shadow-lg transition-shadow">
                <img
                  src={src}
                  alt={`Autism awareness workshop pamphlet ${index + 1}`}
                  loading="lazy"
                  decoding="async"
                  className="w-full aspect-square object-cover"
                />
              </div>
            ))}
          </div>
        </section>

        <section className="bg-white rounded-[2rem] p-6 md:p-10 shadow-lg border border-[#E4DCC6]">
          <div className="flex items-center gap-4 mb-7">
            <div className="w-12 h-12 bg-[#6FA83C]/15 rounded-2xl flex items-center justify-center shrink-0">
              <CalendarHeart className="w-7 h-7 text-[#6FA83C]" />
            </div>
            <div>
              <Eyebrow>Workshop Images</Eyebrow>
              <h2 className="text-2xl md:text-3xl font-bold text-[#4E6327]">Moments from the Autism Workshop</h2>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            {autismWorkshopPhotos.map((src, index) => (
              <div key={src} className="img-zoom bg-[#F7F4EC] rounded-3xl overflow-hidden border border-[#E4DCC6] shadow-sm hover:shadow-lg transition-shadow">
                <img
                  src={src}
                  alt={`Autism awareness workshop moment ${index + 1}`}
                  loading="lazy"
                  decoding="async"
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
            ))}
          </div>
        </section>

        <div className="relative overflow-hidden bg-gradient-to-r from-[#6FA83C] via-[#2FB3A3] to-[#4E6327] animated-gradient rounded-[2rem] p-8 md:p-10 text-white text-center shadow-xl">
          <div aria-hidden className="pattern-dots absolute inset-0 opacity-40" />
          <div className="relative">
            <h2 className="text-2xl md:text-4xl font-bold tracking-tight mb-3">Empowering Families Through Support and Guidance</h2>
            <p className="text-white/90 max-w-3xl mx-auto text-lg">
              Free workshops, camps, and guidance sessions help families understand, support, and empower their children.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
