import { motion } from "motion/react";
import { Target, Eye, CheckCircle, Users, Award, Heart, Shield, Sparkles } from "lucide-react";
import { PageHero, SectionHead, Eyebrow, CTABand } from "../components/design";

export function AboutUs() {
  const whyChooseUs = [
    {
      icon: Users,
      title: "Small Class Sizes",
      description: "Limited enrollment ensures each child receives the attention they deserve",
      color: "#6FA83C"
    },
    {
      icon: Heart,
      title: "Individual Attention",
      description: "Personalized learning plans tailored to each child's unique needs",
      color: "#EF7D5C"
    },
    {
      icon: Shield,
      title: "Safe Environment",
      description: "A secure, nurturing space where children feel protected and valued",
      color: "#45A5C9"
    },
    {
      icon: Award,
      title: "Trained Montessori Teachers",
      description: "Certified educators experienced in Montessori methodology",
      color: "#F5A623"
    },
    {
      icon: Sparkles,
      title: "Therapy Sessions Support",
      description: "Professional staff trained in supporting children with diverse learning needs",
      color: "#2FB3A3"
    },
    {
      icon: CheckCircle,
      title: "Proven Methods",
      description: "Based on the time-tested principles of Maria Montessori",
      color: "#7FB069"
    }
  ];

  return (
    <div className="pt-[72px] bg-[#F7F4EC]">
      <PageHero
        eyebrow="About The Willow Village"
        title="About Us"
        subtitle="Dedicated to nurturing every child's unique journey of growth and learning"
      />

      {/* Our Vision */}
      <section className="py-20 bg-[#F7F4EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Eyebrow>Our Vision</Eyebrow>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-[#6FA83C]/15 rounded-2xl flex items-center justify-center shrink-0">
                  <Eye className="w-7 h-7 text-[#6FA83C]" />
                </div>
                <h2 className="text-3xl md:text-5xl font-bold text-[#4E6327] leading-[1.12] tracking-tight">Our Vision</h2>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed">
                To provide a peaceful, inclusive environment where every child feels valued, respected, and empowered to learn at their own pace. We envision a future where all children, regardless of their learning style or challenges, have access to quality education that celebrates their individuality.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div aria-hidden className="absolute -top-4 -right-4 w-full h-full rounded-[2.5rem] bg-[#6FA83C]/15" />
              <div className="img-zoom relative h-[400px] rounded-[2.5rem] overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1763310225537-f7161d5c93e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb250ZXNzb3JpJTIwY2hpbGRyZW4lMjBsZWFybmluZyUyMGNsYXNzcm9vbXxlbnwxfHx8fDE3NzE2NzI2MTJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Children learning"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Mission */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1 relative"
            >
              <div aria-hidden className="absolute -bottom-4 -left-4 w-full h-full rounded-[2.5rem] bg-[#F5A623]/15" />
              <div className="img-zoom relative h-[400px] rounded-[2.5rem] overflow-hidden shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1544776193-352d25ca82cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmVzY2hvb2wlMjBraWRzJTIwc3R1ZHlpbmd8ZW58MXx8fHwxNzcxNjc0Mjk4fDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Teacher with student"
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2"
            >
              <Eyebrow color="#7FB069">Our Mission</Eyebrow>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-[#7FB069]/15 rounded-2xl flex items-center justify-center shrink-0">
                  <Target className="w-7 h-7 text-[#7FB069]" />
                </div>
                <h2 className="text-3xl md:text-5xl font-bold text-[#4E6327] leading-[1.12] tracking-tight">Our Mission</h2>
              </div>
              <p className="text-lg text-gray-700 leading-relaxed mb-7">
                To support academic, emotional, and social growth through personalized learning experiences rooted in Montessori principles and specialized support services.
              </p>
              <div className="space-y-3">
                {[
                  "Foster independence and confidence in every child",
                  "Provide individualized learning plans for diverse needs",
                  "Create a supportive community for families and children",
                ].map((point) => (
                  <div key={point} className="flex items-start gap-3 bg-[#F7F4EC] rounded-2xl px-5 py-4 border border-[#E4DCC6]">
                    <CheckCircle className="w-6 h-6 text-[#6FA83C] mt-0.5 flex-shrink-0" />
                    <p className="text-gray-700 font-medium">{point}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us — Bento Grid */}
      <section className="py-20 bg-[#F7F4EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="The Willow Difference"
            title="Why Choose The Willow Village?"
            lead="We combine the best of Montessori education with specialized support to create an environment where every child can thrive"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyChooseUs.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className={`card-lift bg-white p-7 rounded-3xl shadow-lg hover:shadow-xl transition-all border border-[#E4DCC6] ${
                  index === 0 || index === 5 ? "lg:col-span-2" : ""
                }`}
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-5"
                  style={{ backgroundColor: `${item.color}1f` }}
                >
                  <item.icon className="w-7 h-7" style={{ color: item.color }} />
                </div>
                <h3 className="text-xl font-bold text-[#4E6327] mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Confidentiality */}
      <section className="relative overflow-hidden py-20 bg-gradient-to-r from-[#6FA83C] via-[#2FB3A3] to-[#4E6327] animated-gradient text-white">
        <div aria-hidden className="pattern-dots absolute inset-0 opacity-50" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto"
          >
            <Shield className="w-16 h-16 mx-auto mb-6 text-[#F1E7CE]" />
            <h2 className="text-3xl md:text-5xl font-bold leading-[1.12] tracking-tight mb-6">
              Built on Trust & Confidentiality
            </h2>
            <p className="text-lg md:text-xl text-white/90 leading-relaxed mb-10">
              We understand that parents of children with special needs seek more than just education—they seek trust, emotional safety, and professional care. At The Willow Village, we maintain strict confidentiality, provide regular progress reports, and ensure open communication with parents every step of the way.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {[
                "Confidentiality Assured",
                "Trained Staff",
                "Parent Communication",
                "Progress Reports",
              ].map((label) => (
                <div key={label} className="bg-white/10 backdrop-blur-sm rounded-2xl p-5 border border-white/15">
                  <p className="font-bold text-2xl mb-2">✓</p>
                  <p className="text-sm font-medium">{label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Maria Montessori Tribute */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative overflow-hidden bg-[#F7F4EC] rounded-[2.5rem] shadow-xl p-8 md:p-14 border border-[#E4DCC6]"
          >
            <p aria-hidden className="absolute -top-6 left-8 text-[160px] leading-none text-[#6FA83C]/10 font-bold select-none">"</p>
            <div className="relative max-w-3xl mx-auto text-center">
              <Eyebrow center>Our Inspiration</Eyebrow>
              <h2 className="text-2xl md:text-4xl font-bold text-[#4E6327] leading-[1.15] tracking-tight mb-7">
                Inspired by Maria Montessori
              </h2>
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed italic">
                "The greatest sign of success for a teacher is to be able to say, 'The children are now working as if I did not exist.'"
              </p>
              <p className="text-gray-600 mt-4 font-medium">— Dr. Maria Montessori</p>
              <p className="text-gray-700 mt-7 leading-relaxed">
                Our approach is built on the foundation of Montessori principles, emphasizing hands-on learning, independence, and respect for each child's natural development.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <CTABand
        title="Give Your Child a Bright Start!"
        text="Limited seats available. Secure your child's place today."
        primaryLabel="Enroll Today"
        primaryTo="/admissions"
        secondaryLabel="Schedule Visit"
        secondaryTo="/contact"
      />
    </div>
  );
}
