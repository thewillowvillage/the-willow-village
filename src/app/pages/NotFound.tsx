import { motion } from "motion/react";
import { Link } from "react-router";
import { Home, ArrowLeft, Compass } from "lucide-react";
import { Eyebrow } from "../components/design";

export function NotFound() {
  return (
    <div className="min-h-screen pt-[72px] bg-[#F7F4EC] flex items-center justify-center relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-float absolute top-16 left-[10%] h-36 w-36 rounded-full bg-[#F5A623]/20 blur-2xl" />
        <div className="animate-float-slow absolute bottom-16 right-[12%] h-44 w-44 rounded-full bg-[#2FB3A3]/20 blur-2xl" />
        <div className="animate-float absolute top-1/3 right-[30%] h-20 w-20 rounded-full bg-[#EF7D5C]/20 blur-xl" style={{ animationDelay: "1.2s" }} />
      </div>
      <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex justify-center">
            <Eyebrow center>Lost Your Way?</Eyebrow>
          </div>
          <h1 className="text-[7rem] md:text-[10rem] leading-none font-bold text-transparent bg-clip-text bg-gradient-to-br from-[#6FA83C] via-[#2FB3A3] to-[#4E6327] mb-2">404</h1>
          <h2 className="text-3xl md:text-4xl font-bold text-[#4E6327] mb-6">
            Page Not Found
          </h2>
          <p className="text-lg text-gray-700 mb-10 max-w-xl mx-auto leading-relaxed">
            Oops! The page you're looking for doesn't exist. Let's get you back on track.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/"
              className="bg-gradient-to-r from-[#6FA83C] to-[#4E6327] text-white px-8 py-4 rounded-full font-bold hover:shadow-2xl transition-all shadow-lg flex items-center gap-2 hover:scale-105"
            >
              <Home className="w-5 h-5" />
              Go to Home
            </Link>
            <button
              onClick={() => window.history.back()}
              className="bg-white text-[#6FA83C] border-2 border-[#6FA83C] px-8 py-4 rounded-full font-bold hover:bg-[#EDF2E1] transition-all shadow-lg flex items-center gap-2 hover:scale-105"
            >
              <ArrowLeft className="w-5 h-5" />
              Go Back
            </button>
            <Link
              to="/programs"
              className="bg-white text-[#4E6327] border-2 border-[#E4DCC6] px-8 py-4 rounded-full font-bold hover:bg-[#EDF2E1] transition-all shadow-lg flex items-center gap-2 hover:scale-105"
            >
              <Compass className="w-5 h-5" />
              Explore Programs
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
