import { motion } from "motion/react";
import { Link } from "react-router";
import { Home, ArrowLeft } from "lucide-react";

export function NotFound() {
  return (
    <div className="min-h-screen pt-24 pb-16 bg-gradient-to-b from-[#F7F4EC] to-white flex items-center justify-center">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-9xl font-bold text-[#6FA83C] mb-4">404</h1>
          <h2 className="text-3xl md:text-4xl font-bold text-[#4E6327] mb-6">
            Page Not Found
          </h2>
          <p className="text-lg text-gray-700 mb-8">
            Oops! The page you're looking for doesn't exist. Let's get you back on track.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/"
              className="bg-[#6FA83C] text-white px-8 py-4 rounded-full font-semibold hover:bg-[#4E6327] transition-all shadow-lg hover:shadow-xl flex items-center gap-2"
            >
              <Home className="w-5 h-5" />
              Go to Home
            </Link>
            <button
              onClick={() => window.history.back()}
              className="bg-white text-[#6FA83C] border-2 border-[#6FA83C] px-8 py-4 rounded-full font-semibold hover:bg-[#E4DCC6] transition-all shadow-lg hover:shadow-xl flex items-center gap-2"
            >
              <ArrowLeft className="w-5 h-5" />
              Go Back
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
