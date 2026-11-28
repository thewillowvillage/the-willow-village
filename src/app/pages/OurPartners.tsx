import { PageHero, Eyebrow } from "../components/design";

export function OurPartners() {
  const partners = [
    {
      name: "Ministry of Education Pakistan",
      category: "Government",
      desc: "We align our curriculum with national educational standards and work closely with the Ministry to advocate for inclusive education policies across Pakistan.",
      icon: "MOE",
    },
    {
      name: "Montessori International Association",
      category: "Education",
      desc: "Providing certified Montessori training, quality learning materials, and ongoing professional development for our Montessori educators.",
      icon: "MIA",
    },
    {
      name: "Sohail University",
      category: "Academic Collaboration",
      desc: "The Willow Village has signed an MOU with Sohail University to create opportunities for inclusive education, student learning, internships, research, training, and community initiatives.",
      icon: "SU",
      link: "/mou",
    },
    {
      name: "Karachi Speech Therapy Network",
      category: "Healthcare",
      desc: "A consortium of certified speech-language pathologists supporting our therapy team with specialist consultations, referrals, and continued education.",
      icon: "STN",
    },
    {
      name: "Community Health Center - Federal B Area",
      category: "Healthcare",
      desc: "Providing accessible healthcare screenings, medical support, and referrals for our students and their families within the local community.",
      icon: "CHC",
    },
    {
      name: "Beebinders by Heebal",
      category: "Collaborative Partner",
      desc: "A valued creative partner supporting The Willow Village community. Connect with Beebinders by Heebal through their social channels.",
      icon: "BH",
      instagram: "https://www.instagram.com/beebindersbyheebal?igsh=MXRwNWtzMTIxZXE5Yg==",
      whatsapp: "03132431876",
      email: "Beebindersbyheebal@gmail.com",
    },
    {
      name: "AJ Studio",
      category: "Collaborative Partner",
      desc: "A creative collaborative partner supporting The Willow Village with visual storytelling, media support, and professional presentation of our school events and community work.",
      icon: "AJ",
      instagram: "https://www.instagram.com/ajstudioofficial",
      facebook: "https://www.facebook.com/ajstudio.com.pk/",
      whatsapp: "923008229414",
      phoneDisplay: "0300 8229414",
      location: "19C, Stadium Lane 1, Phase V, DHA, Karachi, Pakistan",
    },
  ];

  const categories = [...new Set(partners.map((p) => p.category))];

  return (
    <div className="pt-[72px] min-h-screen bg-[#F7F4EC]">
      <PageHero
        eyebrow="Working Together"
        title="Our Partners"
        subtitle="Trusted organizations and institutions we collaborate with to give every child the best possible care and education"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-white rounded-[2rem] p-8 md:p-12 shadow-lg border border-[#E4DCC6] mb-14 text-center">
          <Eyebrow center>Collaboration</Eyebrow>
          <h2 className="text-2xl md:text-4xl font-bold text-[#4E6327] tracking-tight mb-4">Stronger Together</h2>
          <p className="text-gray-700 leading-relaxed max-w-3xl mx-auto text-lg">
            At The Willow Village, we believe no school can do it alone. We have built meaningful relationships
            with leading healthcare providers, educational institutions, government bodies, advocacy groups, and creative collaborators
            to ensure our students receive holistic support at every step of their journey.
          </p>
        </div>

        {categories.map((category) => (
          <div key={category} className="mb-12">
            <div className="flex items-center gap-4 mb-6">
              <h3 className="text-lg font-bold text-[#A67C52] uppercase tracking-[0.14em] shrink-0">{category}</h3>
              <div aria-hidden className="h-px flex-1 bg-[#E4DCC6]" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {partners
                .filter((p) => p.category === category)
                .map((partner) => (
                  <div key={partner.name} className="card-lift bg-white rounded-3xl p-7 shadow-lg border border-[#E4DCC6] hover:shadow-xl transition-shadow">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#6FA83C] to-[#4E6327] text-white font-bold flex items-center justify-center mb-5 shadow-md">
                      {partner.icon}
                    </div>
                    <h3 className="text-lg font-bold text-[#4E6327] mb-1.5 leading-snug">{partner.name}</h3>
                    <span className="inline-block bg-[#EDF2E1] text-[#4E6327] text-xs font-bold px-3 py-1 rounded-full mb-3.5">{partner.category}</span>
                    <p className="text-gray-600 text-sm leading-relaxed mb-3">{partner.desc}</p>
                    {((partner as any).instagram || (partner as any).facebook || (partner as any).whatsapp || (partner as any).email || (partner as any).location || (partner as any).link) && (
                      <div className="space-y-1.5 mt-2 border-t border-[#E4DCC6] pt-3.5">
                        {(partner as any).link && (
                          <a href={(partner as any).link} className="flex items-center gap-2 text-xs text-[#4E6327] hover:text-[#6FA83C] font-bold">
                            View MOU details →
                          </a>
                        )}
                        {(partner as any).instagram && (
                          <a href={(partner as any).instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-xs text-pink-500 hover:text-pink-600 font-medium">
                            <span>Instagram:</span> Open Profile
                          </a>
                        )}
                        {(partner as any).facebook && (
                          <a href={(partner as any).facebook} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-xs text-blue-600 hover:text-blue-700 font-medium">
                            <span>Facebook:</span> Open Page
                          </a>
                        )}
                        {(partner as any).whatsapp && (
                          <a href={`https://wa.me/${(partner as any).whatsapp}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-xs text-green-600 hover:text-green-700 font-medium">
                            <span>WhatsApp:</span> {(partner as any).phoneDisplay || (partner as any).whatsapp}
                          </a>
                        )}
                        {(partner as any).email && (
                          <a href={`mailto:${(partner as any).email}`} className="flex items-center gap-2 text-xs text-[#4E6327] hover:text-[#6FA83C] font-medium">
                            <span>Email:</span> {(partner as any).email}
                          </a>
                        )}
                        {(partner as any).location && (
                          <p className="flex items-start gap-2 text-xs text-gray-600 font-medium">
                            <span className="text-[#A67C52]">Location:</span> {(partner as any).location}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                ))}
            </div>
          </div>
        ))}

        <div className="relative overflow-hidden bg-gradient-to-r from-[#6FA83C] via-[#2FB3A3] to-[#4E6327] animated-gradient rounded-[2rem] p-10 md:p-12 text-white text-center mt-8 shadow-xl">
          <div aria-hidden className="pattern-dots absolute inset-0 opacity-40" />
          <div className="relative">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-3">Become a Partner</h2>
            <p className="text-white/90 mb-2 max-w-xl mx-auto leading-relaxed">
              Are you an organization, clinic, studio, or institution that shares our commitment to inclusive, compassionate education?
              We'd love to explore how we can work together to make a greater impact.
            </p>
            <p className="text-white/70 text-sm mb-7">We welcome partnerships from healthcare providers, educational institutions, NGOs, studios, and community organizations.</p>
            <a
              href="/contact"
              className="inline-block bg-white text-[#4E6327] font-bold px-10 py-3.5 rounded-full shadow-lg hover:bg-[#E4DCC6] hover:scale-105 transition-all text-base"
            >
              Get in Touch
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
