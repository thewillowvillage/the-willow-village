import { motion } from "motion/react";
import { Link } from "react-router";
import Slider from "react-slick";
import { useState } from "react";
import { Heart, Users, Award, Sparkles, BookOpen, Brain, HandHeart, School, Ribbon, GraduationCap, BriefcaseBusiness, BadgeCheck, Clock, ArrowRight, CalendarDays, Wallet } from "lucide-react";
import { Eyebrow, SectionHead } from "../components/design";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
type HeroSlide = {
  image: string;
  title: string;
  subtitle: string;
  description: string;
  primaryButton: string;
  primaryLink: string;
  secondaryButton?: string;
  secondaryLink?: string;
};

const heroSlides: HeroSlide[] = [
  {
    image: "/mou-signing.webp",
    title: "MOU Signed with Sohail University",
    subtitle: "Building Partnerships for Better Education",
    description: "The Willow Village and Sohail University are working together to support inclusive education.",
    primaryButton: "Discover the MOU",
    primaryLink: "/mou",
    secondaryButton: "Become a Partner",
    secondaryLink: "mailto:thewillovillage@gmail.com?subject=Partnership%20with%20The%20Willow%20Village&body=Hello%2C%20I%20would%20like%20to%20discuss%20becoming%20a%20partner%20with%20The%20Willow%20Village.",
  },
  {
    image: "/banner2.webp",
    title: "The Willow Village",
    subtitle: "Shaping Independent Thinkers",
    description: "Where learning meets individual care.",
    primaryButton: "Apply Now",
    primaryLink: "/admissions/apply",
    secondaryButton: "Explore",
    secondaryLink: "/about",
  },
  {
    image: "/banner3.webp",
    title: "Montessori Education",
    subtitle: "Learning Through Care and Support",
    description: "Discover our programs and services.",
    primaryButton: "Apply Now",
    primaryLink: "/admissions/apply",
    secondaryButton: "Explore",
    secondaryLink: "/programs",
  },
];
// Add these to your image array or a new one
const drawerImages = [
  '/neuro-physio.webp',
  '/exciting-news.webp',
  '/inclusive-school.webp',
  '/autism-invitation.webp',
  '/world-autism-day.webp'
];
const drawerSettings = {
  dots: false,
  infinite: true,
  speed: 600, // Faster slide animation
  slidesToShow: 3,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 2000, // Faster auto-slide
  pauseOnHover: true,
  responsive: [
    {
      breakpoint: 1024,
      settings: { 
        slidesToShow: 2 
      }
    },
    {
      breakpoint: 640,
      settings: { 
        slidesToShow: 1, // Strictly one slide
        slidesToScroll: 1,
        centerMode: false, // Disabling this prevents the "squashed" look
        arrows: false
      }
    }
  ]
};
const features = [
  {
    icon: Heart,
    title: "Safe & Nurturing Environment",
    description: "A peaceful, inclusive space where every child feels valued and protected",
    color: "#EF7D5C"
  },
  {
    icon: Users,
    title: "Individual Attention",
    description: "Small class sizes ensure personalized care and focused learning",
    color: "#45A5C9"
  },
  {
    icon: Award,
    title: "Professional Support",
    description: "Trained Montessori teachers and special education professionals",
    color: "#F5A623"
  },
  {
    icon: Sparkles,
    title: "Small Class Size",
    description: "Limited seats for quality education and meaningful interactions",
    color: "#7FB069"
  },
  {
    icon: Brain,
    title: "Therapy / Support Sessions",
    description: "Specialized programs including speech, occupational, and behavioral therapy",
    color: "#2FB3A3"
  },
];

const signaturePrograms = [
  {
    icon: School,
    title: "Care Bridge Initiative",
    image: "/im12.jpeg",
    imageAlt: "Children exploring a busy board wall in an inclusive classroom at The Willow Village",
    description: "We collaborate with mainstream schools to make classrooms more inclusive for children with special needs.",
    color: "#6FA83C",
    points: [
      "Teacher guidance for inclusive classroom strategies",
      "Parent meetings to build practical home-school support",
      "Child observation, recommendations, and follow-up plans",
      "Awareness sessions that encourage empathy and acceptance"
    ],
    link: "/programs#care-bridge"
  },
  {
    icon: Ribbon,
    title: "Aanchal Circle",
    image: "/aanchal-circle.jpg",
    imageAlt: "Mothers with their babies sitting in a support circle, talking and smiling",
    description: "Inspired by a mother's protective care, this circle gives mothers a safe space for emotional support and mental health.",
    color: "#D96C7B",
    points: [
      "Support circles for mothers and caregivers",
      "Mental health guidance in a warm, private environment",
      "Stress management, self-care, and confidence building",
      "Professional listening support for families"
    ],
    link: "/programs#aanchal-circle"
  },
  {
    icon: HandHeart,
    title: "Together We Care",
    image: "/im10.jpeg",
    imageAlt: "Children playing outdoors with parents at a Willow Village community session",
    description: "Our community service program provides free workshops and camps for parents who want to support and empower their children.",
    color: "#2FB3A3",
    points: [
      "Free parent workshops and awareness camps",
      "Guidance on child development and behavior support",
      "Family empowerment through practical tools",
      "Community outreach led by The Willow Village team"
    ],
    link: "/programs#together-we-care"
  }
];

const internshipHighlights = [
  "UN 3-month internship program",
  "Opportunities across education, therapy, administration, media, and community outreach",
  "Hands-on experience with a leading inclusive school environment",
  "Certificate provided after successful completion"
];

const whatsappInternshipLink =
  "https://wa.me/923220277871?text=Assalam%20o%20Alaikum%2C%20I%20want%20to%20apply%20for%20the%203-month%20unpaid%20internship%20program%20at%20The%20Willow%20Village.";

const afterSchoolTherapies = [
  {
    icon: Brain,
    title: "Behavioral Therapy",
    image: "/im6.jpeg",
    imageAlt: "Young girl calmly playing with a sensory tray at The Willow Village",
    description: "Support for attention, emotional regulation, behavior routines, social skills, and confidence.",
    color: "#EF7D5C"
  },
  {
    icon: BookOpen,
    title: "Remedial Therapy",
    image: "/im23.jpeg",
    imageAlt: "Boy reading a picture book aloud at The Willow Village",
    description: "Academic support for reading, writing, concepts, learning gaps, and school readiness.",
    color: "#F5A623"
  },
  {
    icon: Users,
    title: "Physio Support",
    image: "/im19.jpeg",
    imageAlt: "Boy balancing inside a painted tyre during a movement activity at The Willow Village",
    description: "Movement-based support that helps children improve strength, posture, balance, and coordination.",
    color: "#45A5C9"
  },
  {
    icon: Heart,
    title: "Speech Therapy",
    image: "/im15.jpeg",
    imageAlt: "Therapist using a puppet to engage children in a speech session at The Willow Village",
    description: "Language, communication, articulation, expression, and confidence-building support.",
    color: "#2FB3A3"
  }
];

const quickFacts = [
  {
    icon: GraduationCap,
    color: "#6FA83C",
    title: "Montessori Program",
    text: "Child-led learning for ages 2.5–6 years",
    link: "/programs",
  },
  {
    icon: Users,
    color: "#45A5C9",
    title: "Admissions Open",
    text: "Children aged 2.5 to 15 years",
    link: "/admissions",
  },
  {
    icon: Brain,
    color: "#EF7D5C",
    title: "Therapy & Support Services",
    text: "Speech, Occupational, Behaviour & Remedial Therapy",
    link: "/therapy",
  },
  {
    icon: Clock,
    color: "#F5A623",
    title: "School Hours",
    text: "Monday - Friday: 9:00 AM - 9:00 PM",
    link: "/contact",
  },
];

export function Home() {
  const [activeSlide, setActiveSlide] = useState(0);

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    fade: true,
    pauseOnHover: false,
    beforeChange: (_current: number, next: number) => {
      setActiveSlide(next);
    },
  };

  const currentSlide = heroSlides[activeSlide];

  return (
    <div className="pt-[72px]">
      {/* Hero Section with Slider */}
     <section className="relative w-full overflow-hidden">
  <Slider {...sliderSettings}>
    {heroSlides.map((slide, index) => (
      <div
        key={index}
        className="relative h-[clamp(440px,52vw,640px)] w-full overflow-hidden"
      >
        <img
          src={slide.image}
          alt={slide.title}
          loading={index === 0 ? "eager" : "lazy"}
          fetchPriority={index === 0 ? "high" : "low"}
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#22331B]/90 via-[#22331B]/55 to-[#22331B]/10" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#22331B]/60 to-transparent" />
      </div>
    ))}
  </Slider>

  {/* Decorative floating colour shapes over the hero photos */}
  <div aria-hidden className="pointer-events-none absolute inset-0 z-[5] overflow-hidden">
    <div className="animate-float absolute -top-10 right-[12%] h-40 w-40 rounded-full bg-[#F5A623]/30 blur-2xl" />
    <div className="animate-float-slow absolute bottom-6 right-[30%] h-28 w-28 rounded-full bg-[#2FB3A3]/35 blur-2xl" />
    <div className="animate-float absolute top-1/3 left-[45%] h-20 w-20 rounded-full bg-[#EF7D5C]/25 blur-xl" style={{ animationDelay: "1.2s" }} />
  </div>

  <div className="absolute inset-0 z-10 flex items-center">
    <div className="w-full px-5 sm:px-8 lg:px-16">
      <div className="max-w-3xl" key={activeSlide}>
        <p className="hero-text-in inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-sm border border-white/30 px-4 py-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-[0.2em] text-[#F1E7CE] mb-5">
          {currentSlide.subtitle}
        </p>

        <h1 className="hero-text-in hero-text-in-d1 text-4xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight text-white mb-5">
          {currentSlide.title}
        </h1>

        <p className="hero-text-in hero-text-in-d2 text-base sm:text-xl lg:text-2xl text-white/90 mb-8 max-w-xl leading-relaxed">
          {currentSlide.description}
        </p>

        <div className="hero-text-in hero-text-in-d3 flex flex-wrap gap-3">
          <Link
            to={currentSlide.primaryLink}
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-gradient-to-r from-[#6FA83C] to-[#2FB3A3] px-6 py-3.5 text-sm font-bold text-white shadow-xl transition-all hover:scale-105 hover:shadow-2xl sm:px-9 sm:py-4 sm:text-base"
          >
            {currentSlide.primaryButton}
            <ArrowRight className="w-4 h-4" />
          </Link>
          {currentSlide.secondaryButton && currentSlide.secondaryLink && (
            currentSlide.secondaryLink.startsWith("mailto") ? (
              <a
                href={currentSlide.secondaryLink}
                target="_blank"
                rel="noreferrer"
                className="inline-block whitespace-nowrap rounded-full border-2 border-white bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#4E6327] sm:px-9 sm:py-4 sm:text-base"
              >
                {currentSlide.secondaryButton}
              </a>
            ) : (
              <Link
                to={currentSlide.secondaryLink}
                className="inline-block whitespace-nowrap rounded-full border-2 border-white bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-[#4E6327] sm:px-9 sm:py-4 sm:text-base"
              >
                {currentSlide.secondaryButton}
              </Link>
            )
          )}
        </div>
      </div>
    </div>
  </div>
</section>

      {/* Quick Facts Strip */}
      <section className="relative z-20 bg-[#F7F4EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 -mt-12">
            {quickFacts.map((fact) => (
              <Link
                key={fact.title}
                to={fact.link}
                className="card-lift block bg-white rounded-3xl shadow-xl border border-[#E4DCC6] p-6 flex items-start gap-4"
              >
                <div
                  className="w-12 h-12 shrink-0 rounded-2xl flex items-center justify-center"
                  style={{ backgroundColor: `${fact.color}1f` }}
                >
                  <fact.icon className="w-6 h-6" style={{ color: fact.color }} />
                </div>
                <div>
                  <h3 className="font-bold text-[#4E6327] leading-snug">{fact.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed mt-1">{fact.text}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* About Short Intro */}
      <section className="py-20 bg-[#F7F4EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-10 lg:gap-16 items-start">
            <div className="lg:sticky lg:top-28">
              <Eyebrow>Welcome</Eyebrow>
              <h2 className="text-3xl md:text-5xl font-bold text-[#4E6327] leading-[1.12] tracking-tight mb-6">
                Welcome to The Willow Village
              </h2>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-full bg-[#4E6327] text-white px-7 py-3 font-semibold shadow-lg transition-all hover:bg-[#6FA83C] hover:scale-105"
              >
                Learn More <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-lg md:text-xl text-gray-700 leading-relaxed lg:pt-10"
            >
              The Willow Village is a nurturing Montessori environment designed for early learners and children who require additional academic support. We believe every child grows at their own pace, and we are committed to providing a safe, inclusive space where individual potential is celebrated and nurtured with care.
            </motion.p>
          </div>
        </div>
      </section>
      {/* CEO Message */}
<section className="py-20 bg-white">
  <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
    <SectionHead eyebrow="A Message from Our Founder" title="CEO & Founder's Message" />
    <div className="bg-[#F7F4EC] rounded-[2.5rem] shadow-2xl overflow-hidden border border-[#E4DCC6] grid grid-cols-1 md:grid-cols-2">
      <div className="relative min-h-[320px]">
        <img src="/urooj-shahzad.jpg" alt="Urooj Shahzad" loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover object-top" />
      </div>
      <div className="p-8 md:p-12 flex flex-col justify-center">
        <p aria-hidden className="text-7xl leading-none text-[#6FA83C]/30 font-bold mb-2">"</p>
        <p className="text-gray-600 leading-[1.8] mb-5">I am committed to creating a community where differences are celebrated, kindness is lived every day, and every child truly belongs. Inclusion is not just my mission — it is my heart.</p>
        <div className="border-l-4 border-[#6FA83C] bg-white rounded-r-2xl p-4 mb-5">
          <p className="text-[#4E6327] font-bold text-right text-lg" dir="rtl">"ہر بچہ ایک روشنی ہے، بس اُسے چمکنے کا موقع چاہیے۔"</p>
          <p className="text-gray-500 text-[13px] italic mt-2">"Every child is a light — they just need the chance to shine."</p>
        </div>
        <p className="text-gray-600 leading-[1.8] mb-6">Together, we are building a place where every child can shine. 🌿</p>
        <div className="border-t border-[#E4DCC6] pt-5 flex items-center gap-3">
          <div className="w-12 h-12 bg-[#6FA83C] rounded-full flex items-center justify-center text-white font-bold text-lg shrink-0">U</div>
          <div>
            <p className="font-bold text-[#4E6327]">Urooj Shahzad</p>
            <p className="text-[13px] text-[#A67C52]">CEO & Founder, The Willow Village</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>  


{/* Auto-Sliding Announcement Drawer */}
<section className="py-16 bg-[#FBF9F3] border-y border-[#E3E7D2]">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <SectionHead eyebrow="Stay Updated" title="Latest Announcements" />

    <div className="mb-10 text-center">
      <Link to="/courses/neurodiversity" className="inline-flex items-center gap-2.5 bg-gradient-to-r from-[#6FA83C] to-[#2FB3A3] text-white font-bold px-8 py-3.5 rounded-full shadow-lg hover:shadow-xl transition-all hover:scale-105">
        <Brain className="w-5 h-5" />
        Understanding Neurodiversity Course — Registration Open, Register Now →
      </Link>
    </div>

    <div className="announcement-drawer">
      <Slider {...drawerSettings}>
        {drawerImages.map((src, index) => (
          <div key={index} className="px-3">
            <motion.div 
              whileHover={{ y: -10 }}
              className="img-zoom card-lift bg-white rounded-3xl shadow-md overflow-hidden border border-gray-100 transition-shadow hover:shadow-xl"
            >
              <img 
  src={src} 
  alt={`School Update ${index + 1}`} 
  loading="lazy"
  decoding="async"
  className="w-full h-auto object-contain" // Removed aspect ratio to let image dictate height
/>
            </motion.div>
          </div>
        ))}
      </Slider>
    </div>
  </div>
</section>

      {/* Key Features — Bento Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Why Choose Us"
            title="Why Choose The Willow Village?"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`card-lift bg-gradient-to-br from-white to-[#F7F4EC] p-7 rounded-3xl shadow-lg hover:shadow-xl transition-all border border-[#E4DCC6] ${
                  index === 0 || index === 4 ? "lg:col-span-2" : ""
                }`}
              >
                <div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5"
                  style={{ backgroundColor: `${feature.color}20` }}
                >
                  <feature.icon className="w-8 h-8" style={{ color: feature.color }} />
                </div>
                <h3 className="text-xl font-bold text-[#4E6327] mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Programs Section */}
      <section className="py-20 bg-gradient-to-b from-[#F7F4EC] to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="What We Do"
            title="Our Programs"
            lead="Purpose-led programs for children, mothers, schools, and the wider community."
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {signaturePrograms.map((program, index) => (
              <motion.div
                key={program.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                viewport={{ once: true }}
                className="card-lift bg-white rounded-[2rem] shadow-xl overflow-hidden border border-[#E4DCC6] hover:shadow-2xl transition-all flex flex-col"
              >
                <img
                  src={program.image}
                  alt={program.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-48 object-cover"
                />
                <div className="p-7 text-white" style={{ backgroundColor: program.color }}>
                  <program.icon className="w-10 h-10 mb-4" />
                  <h3 className="text-2xl font-bold leading-tight">{program.title}</h3>
                </div>
                <div className="p-7 flex flex-col flex-1">
                  <p className="text-gray-700 leading-relaxed mb-5">{program.description}</p>
                  <ul className="space-y-3 mb-7">
                    {program.points.map((point) => (
                      <li key={point} className="flex items-start gap-3 text-gray-700">
                        <BookOpen className="w-5 h-5 mt-1 flex-shrink-0" style={{ color: program.color }} />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={program.link}
                    className="mt-auto inline-flex items-center gap-2 self-start text-white px-6 py-3 rounded-full font-semibold transition-all hover:scale-105"
                    style={{ backgroundColor: program.color }}
                  >
                    Learn More <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Neurodiversity Course Banner */}
      <section className="py-6 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden bg-gradient-to-br from-[#42581F] via-[#4E6327] to-[#2FB3A3] animated-gradient rounded-[2.5rem] shadow-2xl">
            <div aria-hidden className="pattern-dots absolute inset-0 opacity-50" />
            <div className="relative grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="p-8 md:p-12 lg:p-14 text-white">
                <Eyebrow light>Featured Course</Eyebrow>
                <h2 className="text-3xl md:text-5xl font-bold leading-[1.12] tracking-tight mb-4">
                  Understanding Neurodiversity
                </h2>
                <p className="text-lg md:text-xl text-white/90 leading-relaxed mb-7">
                  A Learning Journey for Parents, Teachers &amp; Caregivers
                </p>
                <div className="flex flex-wrap gap-3 mb-9">
                  <span className="inline-flex items-center gap-2 bg-white/15 border border-white/25 rounded-full px-5 py-2.5 font-semibold text-sm">
                    <CalendarDays className="w-4 h-4" /> 5 December 2026 – 3 January 2027
                  </span>
                  <span className="inline-flex items-center gap-2 bg-white/15 border border-white/25 rounded-full px-5 py-2.5 font-semibold text-sm">
                    <Wallet className="w-4 h-4" /> PKR 20,000
                  </span>
                </div>
                <div className="flex flex-wrap gap-4">
                  <Link
                    to="/courses/neurodiversity"
                    className="inline-flex items-center gap-2 bg-white text-[#4E6327] px-8 py-3.5 rounded-full font-bold shadow-lg transition-all hover:scale-105"
                  >
                    Explore the Course <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to="/courses/neurodiversity"
                    className="inline-block border-2 border-white text-white px-8 py-3.5 rounded-full font-bold transition-all hover:bg-white hover:text-[#4E6327]"
                  >
                    Register Now
                  </Link>
                </div>
              </div>
              <div className="relative min-h-[260px] lg:min-h-full">
                <img
                  src="/course-carousel/neurodiversity-slide-2.webp"
                  alt="Introducing Understanding Neurodiversity — a learning journey for parents, teachers and caregivers, slide 2 of 9"
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#42581F]/50 to-transparent lg:bg-gradient-to-r" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* After School Program */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Ages 4 to 15 Years"
            title="After School Program"
            lead="A supportive after-school program for children who need extra therapeutic care, learning support, and confidence-building after regular school hours."
          />

          <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-8 items-stretch">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative overflow-hidden bg-gradient-to-br from-[#4E6327] to-[#A67C52] rounded-[2rem] p-8 md:p-10 text-white shadow-xl"
            >
              <div aria-hidden className="pattern-dots absolute inset-0 opacity-40" />
              <div className="relative">
                <img
                  src="/im13.jpeg"
                  alt="Therapist guiding a child in a one-on-one therapy session at The Willow Village"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-52 sm:h-64 object-cover rounded-2xl mb-6 shadow-lg"
                />
                <Sparkles className="w-14 h-14 mb-6" />
                <h3 className="text-3xl font-bold mb-5">Care Beyond School Hours</h3>
                <p className="text-white/90 leading-relaxed text-lg mb-6">
                  Children receive targeted support in a calm, nurturing environment where therapists and educators work on each child's individual goals.
                </p>
                <div className="bg-white/15 rounded-2xl p-5">
                  <p className="font-bold mb-2">Best for children who need:</p>
                  <p className="text-white/90">Behavior support, academic help, speech development, physical support, social skills, and structured therapeutic guidance.</p>
                </div>
              </div>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {afterSchoolTherapies.map((therapy, index) => (
                <motion.div
                  key={therapy.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="card-lift bg-[#F7F4EC] rounded-3xl p-6 border border-[#E4DCC6] shadow-md hover:shadow-lg transition-shadow overflow-hidden"
                >
                  <img
                    src={therapy.image}
                    alt={therapy.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-44 w-[calc(100%+3rem)] max-w-none -mx-6 -mt-6 object-cover"
                  />
                  <div aria-hidden className="h-1.5 -mx-6 mb-5" style={{ backgroundColor: therapy.color }} />
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
                    style={{ backgroundColor: `${therapy.color}20` }}
                  >
                    <therapy.icon className="w-7 h-7" style={{ color: therapy.color }} />
                  </div>
                  <h3 className="text-xl font-bold text-[#4E6327] mb-3">{therapy.title}</h3>
                  <p className="text-gray-700 leading-relaxed">{therapy.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Internship Program */}
      <section className="py-20 bg-white pt-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative overflow-hidden bg-gradient-to-r from-[#4E6327] via-[#2FB3A3] to-[#6FA83C] animated-gradient rounded-[2.5rem] p-8 md:p-12 text-white shadow-2xl"
          >
            <div aria-hidden className="pattern-dots absolute inset-0 opacity-40" />
            <div className="relative grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-8 items-center">
              <div>
                <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mb-5">
                  <GraduationCap className="w-9 h-9" />
                </div>
                <Eyebrow light>Career Growth Program</Eyebrow>
                <h2 className="text-3xl md:text-5xl font-bold mb-4">Unpaid Internship Program</h2>
                <p className="text-lg text-white/90 leading-relaxed">
                  The Willow Village offers a 3-month unpaid internship program for passionate learners who want real experience in a caring, professional school environment.
                </p>
              </div>
              <div className="bg-white rounded-3xl p-6 md:p-7 text-gray-700 shadow-xl">
                <h3 className="text-2xl font-bold text-[#4E6327] mb-5 flex items-center gap-3">
                  <BriefcaseBusiness className="w-7 h-7" />
                  Open across multiple domains
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {internshipHighlights.map((item) => (
                    <div key={item} className="flex items-start gap-3 bg-[#F7F4EC] rounded-xl p-4">
                      <BadgeCheck className="w-5 h-5 text-[#6FA83C] mt-1 flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
                <a
                  href={whatsappInternshipLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-block bg-[#6FA83C] text-white px-7 py-3 rounded-full font-semibold hover:bg-[#4E6327] transition-all"
                >
                  Apply for Internship
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
      {/* Call to Action */}
      <section className="relative overflow-hidden py-24 bg-gradient-to-r from-[#6FA83C] via-[#2FB3A3] to-[#4E6327] animated-gradient text-white">
        <div aria-hidden className="pattern-dots absolute inset-0 opacity-50" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-6">
              Give Your Child a Bright Start!
            </h2>
            <p className="text-xl md:text-2xl mb-9 text-white/90">
              Limited seats available. Secure your child's place today.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to="/admissions"
                className="bg-white text-[#6FA83C] px-10 py-4 rounded-full font-bold text-lg hover:bg-[#E4DCC6] transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                Enroll Today
              </Link>
              <Link
                to="/contact"
                className="bg-transparent border-2 border-white text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-[#6FA83C] transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                Schedule Visit
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
