import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  GraduationCap, 
  User, 
  FileCheck, 
  Phone, 
  Mail, 
  MapPin, 
  School, 
  BookOpen, 
  ShieldCheck, 
  Upload,
  Calendar,
  ChevronRight,
  Info,
  CheckCircle2
} from 'lucide-react';

export default function App() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send data to Firebase
    setIsSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full bg-white rounded-3xl shadow-2xl p-10 text-center"
        >
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600">
            <CheckCircle2 size={48} />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Application Submitted!</h2>
          <p className="text-gray-600 mb-8">
            Thank you for applying for the USHE Foundation Scholarship. Your information has been successfully recorded. We will contact you via email or phone for further instructions.
          </p>
          <button 
            onClick={() => setIsSubmitted(false)}
            className="w-full bg-green-700 text-white py-4 rounded-2xl font-bold hover:bg-green-800 transition shadow-lg"
          >
            Apply for another student
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 font-sans">
      {/* Header */}
      <header className="bg-green-700 text-white sticky top-0 z-50 shadow-md">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-white p-2 rounded-xl">
              <GraduationCap className="text-green-700" size={28} />
            </div>
            <div>
              <h1 className="text-xl md:text-2xl font-bold tracking-tight">USHE Foundation</h1>
              <p className="text-xs opacity-90 font-medium hidden md:block">Scholarship Kontagora Portal</p>
            </div>
          </div>
          <nav className="flex items-center gap-6">
            <a href="#eligibility" className="text-sm font-medium hover:text-green-200 transition hidden sm:block">Eligibility</a>
            <a href="#apply" className="bg-white text-green-700 px-5 py-2.5 rounded-xl font-bold shadow-sm hover:bg-gray-100 transition text-sm">
              Apply Now
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative bg-white pt-16 pb-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="inline-block px-4 py-1.5 bg-green-100 text-green-700 rounded-full text-sm font-bold mb-6">
              Empowering Education in Kontagora
            </span>
            <h2 className="text-4xl md:text-6xl font-black leading-tight text-gray-900 mb-8">
              Free JAMB <span className="text-green-700">Registration</span> for Every Qualified Student
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed max-w-xl mb-10">
              The USHE Foundation is proud to support the academic dreams of our youth. We provide full sponsorship for JAMB registration to remove financial barriers to higher education.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#apply" className="bg-green-700 text-white px-8 py-4 rounded-2xl font-bold flex items-center gap-2 hover:bg-green-800 transition shadow-xl shadow-green-200">
                Start My Application <ChevronRight size={20} />
              </a>
              <a href="#requirements" className="border-2 border-gray-200 text-gray-700 px-8 py-4 rounded-2xl font-bold hover:bg-gray-50 transition">
                View Requirements
              </a>
            </div>
          </motion.div>

          <motion.div 
            id="requirements"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-green-700 p-8 md:p-12 rounded-[2.5rem] shadow-2xl relative"
          >
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <GraduationCap size={120} />
            </div>
            <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
              <FileCheck size={28} /> Requirements
            </h3>
            <ul className="space-y-4 text-green-50">
              {[
                "Valid Passport Photograph",
                "National Identity Number (NIN)",
                "Active Phone Number",
                "Local Government Identification",
                "O'Level Results (if available)",
                "Guardian or Parent Contact Information"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 bg-white/10 p-4 rounded-2xl border border-white/10">
                  <span className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center text-xs font-bold">
                    {i + 1}
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Registration Form */}
      <section id="apply" className="py-24 bg-gray-100">
        <div className="max-w-5xl mx-auto px-4">
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white rounded-[2.5rem] shadow-xl overflow-hidden"
          >
            <div className="bg-green-700 p-10 text-center text-white">
              <h2 className="text-3xl font-bold">Scholarship Application Form</h2>
              <p className="opacity-80 mt-2">Please provide accurate information to avoid disqualification</p>
            </div>

            <form onSubmit={handleSubmit} className="p-8 md:p-14 space-y-12">
              {/* Personal Details */}
              <div>
                <h3 className="text-xl font-bold text-gray-900 border-l-4 border-green-700 pl-4 mb-8">Personal Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <FormField label="Full Name" icon={<User size={18}/>} placeholder="Surname First" type="text" required />
                  <FormField label="Date of Birth" icon={<Calendar size={18}/>} type="date" required />
                  <div className="space-y-2">
                    <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider ml-1">Gender</label>
                    <div className="relative">
                      <select className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl px-5 py-4 focus:outline-none focus:border-green-500 transition appearance-none">
                        <option>Select Gender</option>
                        <option>Male</option>
                        <option>Female</option>
                      </select>
                      <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none opacity-50">
                         <ChevronRight size={18} className="rotate-90"/>
                      </div>
                    </div>
                  </div>
                  <FormField label="NIN Number" icon={<ShieldCheck size={18}/>} placeholder="11-digit NIN" type="text" required />
                </div>
              </div>

              {/* Contact Info */}
              <div>
                <h3 className="text-xl font-bold text-gray-900 border-l-4 border-green-700 pl-4 mb-8">Contact Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <FormField label="Phone Number" icon={<Phone size={18}/>} placeholder="080 0000 0000" type="tel" required />
                  <FormField label="Email Address" icon={<Mail size={18}/>} placeholder="your@email.com" type="email" required />
                  <div className="md:col-span-2">
                    <FormField label="Home Address" icon={<MapPin size={18}/>} placeholder="Complete house address" type="text" required />
                  </div>
                </div>
              </div>

              {/* Academic Info */}
              <div>
                <h3 className="text-xl font-bold text-gray-900 border-l-4 border-green-700 pl-4 mb-8">Academic Intentions</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <FormField label="Secondary School Name" icon={<School size={18}/>} placeholder="Full school name" type="text" required />
                  <FormField label="State of Origin" icon={<MapPin size={18}/>} placeholder="State" type="text" required />
                  <FormField label="LGA of Origin" icon={<MapPin size={18}/>} placeholder="Local Government Area" type="text" required />
                  <FormField label="Preferred Course" icon={<BookOpen size={18}/>} placeholder="e.g. Medicine, Engineering" type="text" required />
                  <div className="md:col-span-2">
                    <FormField label="Preferred Institution" icon={<School size={18}/>} placeholder="First Choice University/Polytechnic" type="text" required />
                  </div>
                </div>
              </div>

              {/* Parent Info */}
              <div>
                <h3 className="text-xl font-bold text-gray-900 border-l-4 border-green-700 pl-4 mb-8">Guardian Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <FormField label="Parent/Guardian Name" icon={<User size={18}/>} placeholder="Name" type="text" required />
                  <FormField label="Parent/Guardian Phone" icon={<Phone size={18}/>} placeholder="Phone" type="tel" required />
                </div>
              </div>

              {/* Uploads */}
              <div className="space-y-6">
                <h3 className="text-xl font-bold text-gray-900 border-l-4 border-green-700 pl-4 mb-8">Supporting Documents</h3>
                <div className="p-8 border-2 border-dashed border-gray-200 rounded-3xl bg-gray-50 hover:bg-green-50 hover:border-green-300 transition group cursor-pointer text-center">
                  <Upload className="mx-auto text-gray-400 group-hover:text-green-600 mb-4 transition" size={40} />
                  <p className="font-bold text-gray-700 mb-1">Click to upload Passport Photograph</p>
                  <p className="text-sm text-gray-500">Max size: 2MB (.jpg, .png)</p>
                  <input type="file" className="hidden" />
                </div>
                
                <div className="space-y-4">
                   <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider ml-1">Additional Information</label>
                   <textarea rows={4} placeholder="Tell us anything else you want us to know..." className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl px-5 py-4 focus:outline-none focus:border-green-500 transition resize-none"></textarea>
                </div>
              </div>

              <div className="flex items-start gap-4 p-6 bg-blue-50 rounded-2xl text-blue-800">
                <div className="mt-1"><Info size={20} /></div>
                <div className="flex-1">
                  <div className="flex items-center gap-3 cursor-pointer select-none">
                    <input type="checkbox" className="w-5 h-5 accent-green-600 rounded cursor-pointer" required />
                    <p className="font-medium">
                      I confirm that all information provided is accurate. providing false information will lead to immediate disqualification.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4">
                <button type="submit" className="w-full bg-green-700 text-white px-10 py-6 rounded-3xl font-black text-xl hover:bg-green-800 transition shadow-2xl shadow-green-100 hover:-translate-y-1 flex items-center justify-center gap-3">
                  Submit Final Application <ChevronRight size={24} />
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="bg-green-900 text-white py-24">
        <div className="max-w-7xl mx-auto px-4">
          <div className="max-w-3xl mb-16">
            <h2 className="text-3xl md:text-5xl font-black mb-6">Changing Lives Through Education</h2>
            <p className="text-xl text-green-100">Our foundation has helped over 500 students in the Kontagora region achieve their academic goals.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                title: "100% Free",
                desc: "No hidden fees. We cover the full cost of your JAMB registration directly.",
                icon: <ShieldCheck size={32} />
              },
              {
                title: "Youth Focus",
                desc: "Specially designed for students in the Kontagora local government area.",
                icon: <User size={32} />
              },
              {
                title: "Fast Track",
                desc: "Quick vetting process to ensure you get registered well before the JAMB deadline.",
                icon: <CheckCircle2 size={32} />
              }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="bg-white/10 p-10 rounded-[2rem] border border-white/10"
              >
                <div className="text-green-400 mb-6">{feature.icon}</div>
                <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                <p className="text-green-100/80 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-20">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-8">
              <GraduationCap className="text-green-500" size={32} />
              <h3 className="text-2xl font-black tracking-tight uppercase">USHE Foundation</h3>
            </div>
            <p className="text-gray-400 max-w-sm mb-8">
              A non-governmental organization dedicated to improving access to education and empowering the youth of Kontagora, Niger State.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-green-500">Contact Us</h4>
            <ul className="space-y-4 text-gray-400 italic">
              <li className="flex items-center gap-3 not-italic"><Mail size={16}/> support@ushefoundation.org</li>
              <li className="flex items-center gap-3 not-italic"><Phone size={16}/> +234 800 000 0000</li>
              <li className="flex items-center gap-3 leading-relaxed not-italic"><MapPin size={16}/> Kontagora, Niger State, Nigeria</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-sm uppercase tracking-widest text-green-500">Quick Links</h4>
            <ul className="space-y-4 text-gray-400">
              <li><a href="#" className="hover:text-white transition">About Foundation</a></li>
              <li><a href="#" className="hover:text-white transition">Past Winners</a></li>
              <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white transition">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 mt-20 pt-8 border-t border-white/10 text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} USHE Foundation Scholarship Kontagora. Built for Student Empowerment.</p>
        </div>
      </footer>
    </div>
  );
}

function FormField({ label, icon, ...props }: { label: string, icon: React.ReactNode } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-bold text-gray-700 uppercase tracking-wider ml-1">{label}</label>
      <div className="relative group">
        <div className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-green-600 transition">
          {icon}
        </div>
        <input 
          {...props} 
          className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl pl-12 pr-5 py-4 focus:outline-none focus:border-green-500 transition placeholder:text-gray-300"
        />
      </div>
    </div>
  );
}
