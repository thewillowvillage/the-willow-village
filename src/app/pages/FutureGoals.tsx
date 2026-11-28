import { motion } from "motion/react";
import { Target, TrendingUp, Users, Award, BookOpen, Brain, Lightbulb, Heart, Sparkles, GraduationCap, TreePine } from "lucide-react";
import { PageHero, SectionHead, Eyebrow } from "../components/design";

export function FutureGoals() {
  const studentGoals = [
    {
      icon: TrendingUp,
      title: "Academic Growth at Individual Pace",
      description: "We aim to help every child achieve their personal academic potential through individualized learning plans",
      color: "#6FA83C"
    },
    {
      icon: Sparkles,
      title: "Confidence & Independence",
      description: "Develop self-confidence, independence, and decision-making skills from an early age",
      color: "#7FB069"
    },
    {
      icon: Heart,
      title: "Emotional & Social Development",
      description: "Help children build emotional regulation, positive behavior, communication skills, and social interaction abilities",
      color: "#EF7D5C"
    },
    {
      icon: GraduationCap,
      title: "Strong Foundation for Primary Education",
      description: "Prepare Montessori students for smooth transition into mainstream primary schooling",
      color: "#F5A623"
    },
    {
      icon: Users,
      title: "Special Support Students Integration",
      description: "Gradually support children with learning difficulties to improve focus, strengthen academic skills, and integrate into regular classroom settings where possible",
      color: "#A67C52"
    },
    {
      icon: Lightbulb,
      title: "Life Skills Development",
      description: "Teach problem solving, responsibility, respect, and teamwork",
      color: "#6FA83C"
    }
  ];

  const schoolGoals = [
    {
      icon: Award,
      title: "Become a Leading Inclusive Montessori Center",
      description: "To be recognized as a trusted early childhood and Therapy Session support learning center in the region",
      timeline: "3-5 Years",
      color: "#6FA83C"
    },
    {
      icon: Brain,
      title: "Professional Development",
      description: "Continuously train teachers in Montessori methods, special education strategies, and child psychology",
      timeline: "Ongoing",
      color: "#45A5C9"
    },
    {
      icon: Heart,
      title: "Expand Therapy Services",
      description: "Add certified speech therapists, occupational therapy room, and child counseling services",
      timeline: "2-3 Years",
      color: "#EF7D5C"
    },
    {
      icon: BookOpen,
      title: "Establish Primary Section",
      description: "Gradually expand to Grade 1-5 inclusive education model",
      timeline: "5-7 Years",
      color: "#F5A623"
    },
    {
      icon: Users,
      title: "Parent Education Programs",
      description: "Conduct parenting workshops, awareness sessions about ADHD & learning difficulties, and home support training",
      timeline: "1-2 Years",
      color: "#2FB3A3"
    },
    {
      icon: Target,
      title: "Digital & Smart Learning",
      description: "Introduce smart boards, digital progress tracking, and parent communication portal",
      timeline: "2-4 Years",
      color: "#7FB069"
    }
  ];

  const longTermVision = [
    {
      title: "Fully Inclusive School",
      description: "Montessori to Middle School",
      icon: "🏫"
    },
    {
      title: "Certified Therapy Center",
      description: "Professional support services",
      icon: "🏥"
    },
    {
      title: "Training Center",
      description: "For Montessori teachers",
      icon: "🎓"
    },
    {
      title: "Scholarship Program",
      description: "For deserving children",
      icon: "💝"
    }
  ];

  return (
    <div className="pt-[72px] bg-[#F7F4EC]">
      <PageHero
        eyebrow="Looking Ahead"
        title="Future Goals"
        subtitle="Our vision for growth, excellence, and expanded impact"
      />

      {/* Introduction */}
      <section className="py-16 bg-[#F7F4EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center max-w-4xl mx-auto"
          >
            <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
              At The Willow Village, our future goals reflect our commitment to growth, inclusion, professional standards, and long-term expansion. We envision a future where every child has access to quality education that honors their unique journey.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Student Goals */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="For Our Students"
            title="Future Goals for Our Students"
            lead="Every child's success is our priority"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {studentGoals.map((goal, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card-lift bg-[#F7F4EC] rounded-3xl shadow-md hover:shadow-xl transition-all border border-[#E4DCC6] p-7 overflow-hidden"
              >
                <div aria-hidden className="h-1.5 -mx-7 -mt-7 mb-6" style={{ backgroundColor: goal.color }} />
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
                  style={{ backgroundColor: `${goal.color}20` }}
                >
                  <goal.icon className="w-7 h-7" style={{ color: goal.color }} />
                </div>
                <h3 className="text-xl font-bold text-[#4E6327] mb-3">{goal.title}</h3>
                <p className="text-gray-600 leading-relaxed">{goal.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* School Vision Goals */}
      <section className="py-16 bg-[#F7F4EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="For Our School"
            title="Future Goals for The Willow Village"
            lead="Building a brighter future through strategic growth"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {schoolGoals.map((goal, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card-lift bg-white rounded-[2rem] shadow-lg hover:shadow-xl transition-all border border-[#E4DCC6] overflow-hidden"
              >
                <div className="relative p-5 md:p-6 flex items-center justify-between gap-4 overflow-hidden" style={{ backgroundColor: goal.color }}>
                  <div aria-hidden className="pattern-dots absolute inset-0 opacity-40" />
                  <div className="relative flex items-center gap-3.5 min-w-0">
                    <div className="w-11 h-11 shrink-0 bg-white/20 rounded-2xl flex items-center justify-center">
                      <goal.icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-lg md:text-xl font-bold text-white leading-snug">{goal.title}</h3>
                  </div>
                  <span className="relative shrink-0 bg-white/25 backdrop-blur-sm text-white px-3.5 py-1.5 rounded-full text-sm font-bold">
                    {goal.timeline}
                  </span>
                </div>
                <div className="p-6 md:p-7">
                  <p className="text-gray-700 leading-relaxed">{goal.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Safe & Calm Campus */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative overflow-hidden bg-[#F7F4EC] rounded-[2.5rem] shadow-xl p-8 md:p-14 border border-[#E4DCC6]"
          >
            <div className="text-center max-w-3xl mx-auto">
              <div className="w-20 h-20 mx-auto mb-7 bg-[#6FA83C]/15 rounded-[1.75rem] flex items-center justify-center">
                <TreePine className="w-10 h-10 text-[#6FA83C]" />
              </div>
              <Eyebrow center>Our Dream Campus</Eyebrow>
              <h2 className="text-2xl md:text-4xl font-bold text-[#4E6327] tracking-tight mb-6">
                Safe & Calm Learning Campus
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                We envision developing a nature-based campus environment inspired by the "Willow" concept—peaceful, strong, and flexible. A place where children feel connected to nature while learning in a secure, nurturing environment.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 10-Year Vision */}
      <section className="py-16 bg-[#F7F4EC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHead
            eyebrow="The Big Picture"
            title="Long-Term Dream (10-Year Vision)"
            lead="Our aspirational goals for the next decade"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {longTermVision.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="card-lift relative overflow-hidden bg-gradient-to-br from-[#6FA83C] to-[#4E6327] text-white rounded-[2rem] shadow-lg hover:shadow-2xl transition-all p-8 text-center"
              >
                <div aria-hidden className="pattern-dots absolute inset-0 opacity-30" />
                <div className="relative">
                  <div className="text-6xl mb-4">{item.icon}</div>
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-white/90">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Based on Maria Montessori */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="relative overflow-hidden bg-[#F7F4EC] rounded-[2.5rem] shadow-xl p-8 md:p-14 border border-[#E4DCC6]"
          >
            <p aria-hidden className="absolute -top-6 left-8 text-[160px] leading-none text-[#6FA83C]/10 font-bold select-none">"</p>
            <div className="relative text-center max-w-4xl mx-auto">
              <Eyebrow center>Our Foundation</Eyebrow>
              <h2 className="text-2xl md:text-4xl font-bold text-[#4E6327] tracking-tight mb-7">
                Rooted in Montessori Principles
              </h2>
              <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-6 italic">
                "The child is both a hope and a promise for mankind."
              </p>
              <p className="text-gray-600 mb-7">— Dr. Maria Montessori</p>
              <p className="text-lg text-gray-700 leading-relaxed">
                All our future goals are grounded in the timeless principles introduced by Maria Montessori—respect for the child, hands-on learning, and the belief that every child has incredible potential waiting to be unlocked.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="relative overflow-hidden py-20 bg-gradient-to-r from-[#6FA83C] to-[#7FB069] text-white">
        <div aria-hidden className="pattern-dots absolute inset-0 opacity-50" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
              Be Part of Our Journey
            </h2>
            <p className="text-xl text-white/90 mb-9 max-w-3xl mx-auto">
              Join us as we work towards creating a brighter future for all children. Together, we can make a lasting difference.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="/admissions"
                className="bg-white text-[#6FA83C] px-10 py-4 rounded-full font-bold text-lg hover:bg-[#E4DCC6] transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                Enroll Your Child
              </a>
              <a
                href="/contact"
                className="bg-transparent border-2 border-white text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-[#6FA83C] transition-all shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                Learn More
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
