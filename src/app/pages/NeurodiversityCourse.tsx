export function NeurodiversityCourse() {
  return (
    <div className="pt-24 min-h-screen bg-[#F9F5EE]">
      <div className="bg-[#7A9B3A] text-white py-16 px-4 text-center">
        <h1 className="text-4xl sm:text-5xl font-bold mb-3">Understanding Neurodiversity</h1>
        <p className="text-white/90 text-lg max-w-2xl mx-auto">
          A course at The Willow Village — registration is now open
        </p>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-14 space-y-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="bg-white rounded-2xl p-6 shadow-md border border-[#E8DCC4] text-center">
            <h3 className="font-bold text-[#6B7A3A] text-base mb-2">Course Dates</h3>
            <p className="text-lg font-bold text-[#A67C52]">5 December 2026 – 3 January 2027</p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-md border border-[#E8DCC4] text-center">
            <h3 className="font-bold text-[#6B7A3A] text-base mb-2">Course Fee</h3>
            <p className="text-lg font-bold text-[#A67C52]">PKR 20,000</p>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-md border border-[#E8DCC4] text-center">
            <h3 className="font-bold text-[#6B7A3A] text-base mb-2">Registration Closes</h3>
            <p className="text-lg font-bold text-[#A67C52]">Saturday, 28 November 2026</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-md border border-[#E8DCC4] text-center">
          <h2 className="text-2xl font-bold text-[#6B7A3A] mb-4">Register Now</h2>
          <p className="text-gray-600 text-sm leading-relaxed mb-6">
            Fill in the registration form to book your place, or scan the QR code.
          </p>
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLSf-1KE_KtVZTSEV-jnqyURHjOg1N2hVWZ_OHwzuqRnaLyGljQ/viewform"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-[#7A9B3A] text-white font-semibold px-10 py-3.5 rounded-full hover:bg-[#6B7A3A] transition-colors text-base mb-8"
          >
            Register Now
          </a>
          <div>
            <img
              src="/neurodiversity-course-qr.png"
              alt="Scan to Register — Understanding Neurodiversity course registration QR code"
              className="w-56 h-auto mx-auto rounded-xl border border-[#E8DCC4]"
            />
            <p className="text-gray-500 text-sm mt-3">Scan to Register</p>
          </div>
        </div>

        <div className="bg-[#E8DCC4] rounded-2xl p-6 text-center">
          <p className="text-gray-700 text-sm leading-relaxed">
            <strong className="text-[#6B7A3A]">The Willow Village</strong> — Montessori and therapy centre in Karachi.
            Founder: Urooj Shahzad. Timings: 9:00 AM – 9:00 PM. Email:{" "}
            <strong className="text-[#6B7A3A]">thewillovillage@gmail.com</strong>
          </p>
        </div>
      </div>
    </div>
  );
}
