import { motion } from "motion/react";
import { MessageCircle, Hand, Heart, BookOpen, Users, Brain, TrendingUp, Shield, ClipboardList, User, GraduationCap, ArrowRight } from "lucide-react";
import { PageHero, SectionHead, Eyebrow } from "../components/design";

export function TherapySupport() {
  const therapyServices = [
    {
      icon: MessageCircle,
      title: "Speech Therapy",
      description: "Professional support for children experiencing speech delays, articulation difficulties, or language development challenges",
      benefits: [
        "Articulation improvement",
        "Language development",
        "Communication skills",
        "Confidence building"
      ],
      color: "#45A5C9"
    },
    {
      icon: Hand,
      title: "Occupational Therapy",
      description: "Helping children develop fine motor skills, sensory processing, and daily living skills",
      benefits: [
        "Fine motor development",
        "Sensory integration",
        "Self-care skills",
        "Coordination improvement"
      ],
      color: "#2FB3A3"
    },
    {
      icon: Heart,
      title: "Behavior Support",
      description: "Positive behavior strategies to help children develop emotional regulation and social skills",
      benefits: [
        "Emotional regulation",
        "Social skills",
        "Positive behavior",
        "Self-control"
      ],
      color: "#EF7D5C"
    },
    {
      icon: BookOpen,
      title: "Remedial Classes",
      description: "Targeted academic support to strengthen foundational skills in reading, writing, and mathematics",
      benefits: [
        "Academic strengthening",
        "Confidence building",
        "Learning strategies",
        "Progress tracking"
      ],
      color: "#F5A623"
    }
  ];

  const processSteps = [
    {
      step: "1",
      title: "Initial Assessment",
      description: "Comprehensive evaluation of child's needs and strengths",
      icon: Brain
    },
    {
      step: "2",
      title: "Individual Plan",
      description: "Customized therapy plan with specific goals",
      icon: BookOpen
    },
    {
      step: "3",
      title: "Regular Sessions",
      description: "Consistent one-on-one or small group sessions",
      icon: Users
    },
    {
      step: "4",
      title: "Progress Monitoring",
      description: "Ongoing tracking and adjustment of strategies",
      icon: TrendingUp
    }
  ];

  const specialItems = [
    { title: "Individual Learning Plans", desc: "Customized to each child's needs", icon: ClipboardList, color: "#6FA83C" },
    { title: "One-on-One Sessions", desc: "Focused individual attention", icon: User, color: "#45A5C9" },
    { title: "Small Group Therapy", desc: "Social learning opportunities", icon: Users, color: "#EF7D5C" },
    { title: "Trained Educators", desc: "Certified and experienced staff", icon: GraduationCap, color: "#F5A623" },
    { title: "Parent Communication", desc: "Regular updates and guidance", icon: MessageCircle, color: "#2FB3A3" },
    { title: "Progress Reports", desc: "Detailed tracking of development", icon: TrendingUp, color: "#7FB069" }
  ];

  return (
    <div className="pt-[72px] bg-[#F7F4EC]">
      <PageHero
        eyebrow="Therapy & Support"
        title="Therapy & Support Services"
        subtitle="Specialized support designed to help every child reach their full potential"
      />

      {/* Introduction */}
      <section className="py-20 bg-[#F7F4EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_0.85fr] gap-8 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="bg-white rounded-[2rem] shadow-lg border border-[#E4DCC6] p-8 md:p-10 flex flex-col justify-center"
            >
              <Eyebrow>How We Help</Eyebrow>
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
                At The Willow Village, we understand that some children need extra support to thrive. Our comprehensive therapy and support services are carefully designed to address individual needs with compassion, professionalism, and proven methods.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative overflow-hidden bg-gradient-to-br from-[#6FA83C] to-[#4E6327] text-white rounded-[2rem] p-8 md:p-10 shadow-2xl"
            >
              <div aria-hidden className="pattern-dots absolute inset-0 opacity-40" />
              <div className="relative">
                <Shield className="w-12 h-12 mb-4 text-[#F1E7CE]" />
                <h2 className="text-2xl md:text-3xl font-bold mb-4">
                  Professional & Confidential Support
                </h2>
                <p className="text-lg text-white/90 leading-relaxed">
                  Parents of children with special needs seek trust and emotional safety. We provide a secure environment with trained professionals who understand each child's unique journey.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Therapy Services — modern feature cards */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Our Services"
            title="Our Therapy Services"
            lead="Expert support across multiple areas of development"
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {therapyServices.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card-lift bg-[#F7F4EC] rounded-[2rem] shadow-lg hover:shadow-2xl transition-all border border-[#E4DCC6] overflow-hidden"
              >
                <div aria-hidden className="h-2" style={{ backgroundColor: service.color }} />
                <div className="p-7 md:p-8">
                  <div className="flex items-start gap-5 mb-5">
                    <div
                      className="w-16 h-16 shrink-0 rounded-2xl flex items-center justify-center"
                      style={{ backgroundColor: `${service.color}26` }}
                    >
                      <service.icon className="w-8 h-8" style={{ color: service.color }} />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-[#4E6327] mb-2">{service.title}</h3>
                      <p className="text-gray-700 leading-relaxed">{service.description}</p>
                    </div>
                  </div>

                  <div className="bg-white rounded-2xl p-5 border border-[#E4DCC6]">
                    <p className="font-semibold text-[#4E6327] mb-3">Benefits:</p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {service.benefits.map((benefit, i) => (
                        <li key={i} className="flex items-center gap-2.5 text-gray-600">
                          <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: service.color }}></span>
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Session Fees & Therapists — modern pricing cards */}
      <section className="py-20 bg-[#F7F4EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="Simple, Transparent Pricing"
            title="Session Fees & Our Therapists"
            lead="Every therapy session is PKR 1,500 for 30 minutes"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            {[
              { title: "Speech Therapy", therapist: "Ms. Muskan Zuberi", color: "#45A5C9" },
              { title: "Occupational Therapy", therapist: "Ms. Maliha Sajid (Head of Occupational Therapy) & Sir Mustafa Ghazanfar", color: "#2FB3A3" },
              { title: "Behaviour Therapy", therapist: "Sir Manzar Abbas", color: "#EF7D5C" },
              { title: "Remedial Therapy", therapist: "Ms. Urooj Anees", color: "#F5A623" }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card-lift bg-white rounded-3xl shadow-lg border border-[#E4DCC6] p-7 text-center overflow-hidden"
              >
                <div aria-hidden className="h-1.5 -mx-7 -mt-7 mb-6" style={{ backgroundColor: item.color }} />
                <h3 className="text-xl font-bold text-[#4E6327] mb-4">{item.title}</h3>
                <p className="text-4xl font-bold mb-1" style={{ color: item.color }}>PKR 1,500</p>
                <p className="text-gray-500 text-sm mb-5">per session • 30 minutes</p>
                <div className="border-t border-[#E4DCC6] pt-4">
                  <p className="text-gray-700 text-sm leading-relaxed">
                    <span className="font-semibold text-[#4E6327]">Therapist: </span>
                    {item.therapist}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-[#4E6327] to-[#6FA83C] rounded-3xl shadow-lg p-7 md:p-8 flex flex-col md:flex-row items-center justify-between gap-4 text-white"
          >
            <h3 className="text-xl md:text-2xl font-bold">Initial Assessment</h3>
            <p>
              <span className="text-3xl font-bold">PKR 1,500</span>
              <span className="text-white/80 text-sm"> • 30 minutes</span>
            </p>
          </motion.div>
        </div>
      </section>

      {/* Evening OPD */}
      <section className="relative overflow-hidden py-20 bg-gradient-to-r from-[#6FA83C] via-[#2FB3A3] to-[#4E6327] animated-gradient text-white">
        <div aria-hidden className="pattern-dots absolute inset-0 opacity-50" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Eyebrow center light>After-Hours Care</Eyebrow>
            <h2 className="text-3xl md:text-5xl font-bold leading-[1.12] tracking-tight mb-4">Evening OPD</h2>
            <p className="text-xl text-white/90 mb-9">
              Monday – Friday • 6:00 PM – 9:00 PM
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {["Occupational Therapy", "Behaviour Therapy", "Speech Therapy", "Adult Counseling", "Remedial & Special Education"].map((service) => (
                <span key={service} className="bg-white/15 border border-white/30 text-white font-semibold px-5 py-2.5 rounded-full backdrop-blur-sm">
                  {service}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="How It Works"
            title="Our Support Process"
            lead="A structured approach to ensure effective support for every child"
          />

          <div className="relative">
            <div aria-hidden className="hidden lg:block absolute top-10 left-[12%] right-[12%] h-0.5 bg-gradient-to-r from-[#6FA83C]/20 via-[#6FA83C]/50 to-[#6FA83C]/20" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
              {processSteps.map((step, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="card-lift bg-gradient-to-b from-white to-[#F7F4EC] rounded-3xl shadow-lg hover:shadow-xl transition-all border border-[#E4DCC6] p-7 h-full text-center"
                >
                  <div className="relative w-20 h-20 mx-auto mb-5">
                    <div className="w-20 h-20 bg-white border-2 border-[#6FA83C]/30 rounded-full flex items-center justify-center shadow-md">
                      <step.icon className="w-9 h-9 text-[#6FA83C]" />
                    </div>
                    <span className="absolute -top-1.5 -right-1.5 w-8 h-8 bg-[#6FA83C] text-white rounded-full flex items-center justify-center font-bold text-sm shadow-md">
                      {step.step}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-[#4E6327] mb-3">{step.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{step.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What We Offer */}
      <section className="py-20 bg-[#F7F4EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white rounded-[2.5rem] shadow-xl p-8 md:p-12 border border-[#E4DCC6]"
          >
            <SectionHead
              eyebrow="The Willow Difference"
              title="What Makes Our Support Special"
            />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {specialItems.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="card-lift bg-gradient-to-br from-[#F7F4EC] to-white rounded-3xl p-6 shadow-md hover:shadow-lg transition-all border border-[#E4DCC6]"
                >
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
                    style={{ backgroundColor: `${item.color}1f` }}
                  >
                    <item.icon className="w-6 h-6" style={{ color: item.color }} />
                  </div>
                  <h3 className="font-bold text-[#4E6327] mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-600">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="relative overflow-hidden py-20 bg-gradient-to-r from-[#6FA83C] to-[#7FB069] text-white">
        <div aria-hidden className="pattern-dots absolute inset-0 opacity-50" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold leading-[1.12] tracking-tight mb-6">
              Need Support for Your Child?
            </h2>
            <p className="text-xl text-white/90 mb-9 max-w-3xl mx-auto">
              Every child deserves the right support to thrive. Let us help your child reach their full potential with our specialized therapy and support services.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="tel:+923220277871"
                className="bg-white text-[#6FA83C] px-8 py-4 rounded-full font-bold text-lg hover:bg-[#E4DCC6] transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                Call: +92 322 0277871
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 bg-transparent border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-[#6FA83C] transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                Book Assessment <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
