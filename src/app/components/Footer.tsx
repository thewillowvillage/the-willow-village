import { Link } from "react-router";
import { Phone, Mail, MapPin, Clock, Heart, Leaf } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#2C3D1C] text-white">
      <div aria-hidden className="h-1.5 bg-gradient-to-r from-[#6FA83C] via-[#F5A623] to-[#EF7D5C]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* About */}
          <div>
            <div className="bg-white rounded-2xl p-2.5 w-fit mb-4 shadow-md">
              <img src="/logo.png" alt="The Willow Village" className="h-16 w-auto" />
            </div>
            <div className="font-bold text-[#F1E7CE] text-lg">The Willow Village</div>
            <div className="text-sm text-white/60 italic mb-3">Shaping Independent Thinkers</div>
            <p className="text-sm text-white/85 leading-relaxed">
              A nurturing Montessori environment for early learners and children requiring special support.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg mb-5 text-[#F1E7CE] after:content-[''] after:block after:w-9 after:h-[3px] after:rounded-full after:bg-gradient-to-r after:from-[#6FA83C] after:to-[#F5A623] after:mt-2.5">Quick Links</h3>
            <ul className="space-y-2.5">
              <li><Link to="/about" className="text-sm text-white/85 hover:text-[#F1E7CE] transition-colors">About Us</Link></li>
              <li><Link to="/programs" className="text-sm text-white/85 hover:text-[#F1E7CE] transition-colors">Programs</Link></li>
              <li><Link to="/therapy" className="text-sm text-white/85 hover:text-[#F1E7CE] transition-colors">Therapy & Support</Link></li>
              <li><Link to="/admissions" className="text-sm text-white/85 hover:text-[#F1E7CE] transition-colors">Admissions</Link></li>
              <li><Link to="/courses/neurodiversity" className="text-sm text-white/85 hover:text-[#F1E7CE] transition-colors">Neurodiversity Course</Link></li>
              <li><Link to="/gallery" className="text-sm text-white/85 hover:text-[#F1E7CE] transition-colors">Gallery</Link></li>
              <li><Link to="/contact" className="text-sm text-white/85 hover:text-[#F1E7CE] transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Programs */}
          <div>
            <h3 className="font-bold text-lg mb-5 text-[#F1E7CE] after:content-[''] after:block after:w-9 after:h-[3px] after:rounded-full after:bg-gradient-to-r after:from-[#6FA83C] after:to-[#F5A623] after:mt-2.5">Our Programs</h3>
            <ul className="space-y-2.5 text-sm text-white/85">
              <li className="flex items-center gap-2"><Leaf className="w-4 h-4 text-[#9DBE6B] shrink-0" /> Montessori (2.5-6 years)</li>
              <li className="flex items-center gap-2"><Leaf className="w-4 h-4 text-[#9DBE6B] shrink-0" /> Therapy Center</li>
              <li className="flex items-center gap-2"><Leaf className="w-4 h-4 text-[#9DBE6B] shrink-0" /> Individual Learning Plans</li>
              <li className="flex items-center gap-2"><Leaf className="w-4 h-4 text-[#9DBE6B] shrink-0" /> Speech Therapy</li>
              <li className="flex items-center gap-2"><Leaf className="w-4 h-4 text-[#9DBE6B] shrink-0" /> Behavior Support</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-bold text-lg mb-5 text-[#F1E7CE] after:content-[''] after:block after:w-9 after:h-[3px] after:rounded-full after:bg-gradient-to-r after:from-[#6FA83C] after:to-[#F5A623] after:mt-2.5">Contact Us</h3>
            <ul className="space-y-3.5">
              <li className="flex items-center gap-2.5 text-sm">
                <Phone className="w-4 h-4 text-[#9DBE6B] shrink-0" />
                <a href="tel:+923220277871" className="hover:text-[#F1E7CE] transition-colors">+92 322 0277871</a>
              </li>
              <li className="flex items-center gap-2.5 text-sm">
                <Mail className="w-4 h-4 text-[#9DBE6B] shrink-0" />
                <a href="mailto:thewillovillage@gmail.com" className="hover:text-[#F1E7CE] transition-colors break-all">thewillovillage@gmail.com</a>
              </li>
              <li className="flex items-start gap-2.5 text-sm">
                <Clock className="w-4 h-4 mt-0.5 text-[#9DBE6B] shrink-0" />
                <span>Monday - Friday: 9:00 AM - 9:00 PM</span>
              </li>
              <li className="flex items-start gap-2.5 text-sm">
                <MapPin className="w-4 h-4 mt-0.5 text-[#9DBE6B] shrink-0" />
                <span>House# B, 8, Federal B Area Block 12 Gulberg Town, Karachi, 75950</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 text-center text-sm">
          <p className="flex items-center justify-center gap-1.5 text-white/90">
            Made with <Heart className="w-4 h-4 text-red-400 fill-red-400" /> for every child's unique journey
          </p>
          <p className="mt-1.5 text-white/60">
            © 2026 The Willow Village. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
