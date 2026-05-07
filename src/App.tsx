import { useState, useEffect } from 'react';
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
  CheckCircle2,
  Menu,
  X,
  ArrowRight,
  Award,
  Globe,
  Clock
} from 'lucide-react';

export default function App() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-xl w-full text-center p-8 md:p-12 border-2 border-green-700/10 rounded-[3rem] bg-green-50/30"
        >
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", damping: 12, stiffness: 200, delay: 0.2 }}
            className="w-24 h-24 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-8 text-white shadow-xl shadow-green-200"
          >
            <CheckCircle2 size={48} />
          </motion.div>
          <h2 className="text-4xl font-black text-gray-900 mb-6 uppercase tracking-tight">Application Received</h2>
          <p className="text-xl text-gray-600 mb-10 leading-relaxed">
            Thank you for applying. Your details have been securely recorded in the USHE Foundation database. Our vetting committee will review your application soon.
          </p>
          <div className="bg-white p-6 rounded-3xl border border-green-100 mb-10 text-left">
            <h4 className="font-bold text-green-800 mb-2 flex items-center gap-2">
              <Info size={18} /> What's next?
            </h4>
            <ul className="text-gray-600 text-sm space-y-2">
              <li>• Check your SMS for a confirmation code</li>
              <li>• Await a call from our regional coordinator</li>
              <li>• Bring original NIN slip for physical verification</li>
            </ul>
          </div>
          <button 
            onClick={() => setIsSubmitted(false)}
            className="w-full bg-green-700 text-white py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-green-800 transition-all active:scale-[0.98] shadow-2xl shadow-green-200"
          >
            Submit Another Application
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-gray-900 selection:bg-green-100 selection:text-green-900">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${scrolled ? 'bg-white/80 backdrop-blur-xl border-b border-gray-100 py-3' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="bg-green-700 text-white p-2 rounded-xl group-hover:rotate-12 transition-transform duration-300">
              <GraduationCap size={24} />
            </div>
            <div className="flex flex-col">
              <span className="font-black text-xl tracking-tighter uppercase leading-none">USHE FOUNDATION</span>
              <span className="text-[10px] font-bold text-green-700 uppercase tracking-widest leading-none mt-1">Scholarship Portal</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-sm font-bold uppercase tracking-widest hover:text-green-700 transition">About</a>
            <a href="#eligibility" className="text-sm font-bold uppercase tracking-widest hover:text-green-700 transition">Eligibility</a>
            <button className="bg-green-700 text-white px-8 py-3 rounded-xl font-bold uppercase tracking-widest text-xs hover:bg-green-800 transition shadow-xl shadow-green-100">
              Apply Now
            </button>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-[90] bg-white pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-8">
              <a href="#about" onClick={() => setIsMenuOpen(false)} className="text-3xl font-black uppercase tracking-tighter">About</a>
              <a href="#eligibility" onClick={() => setIsMenuOpen(false)} className="text-3xl font-black uppercase tracking-tighter">Eligibility</a>
              <a href="#apply" onClick={() => setIsMenuOpen(false)} className="bg-green-700 text-white p-6 rounded-3xl text-center font-black uppercase tracking-widest">Start Application</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-50 text-green-700 rounded-full text-xs font-black uppercase tracking-widest mb-8 border border-green-100">
              <Award size={14} /> 2026 Registration Open
            </div>
            <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] text-gray-900 mb-8 uppercase">
              Free <span className="text-green-700">JAMB</span> Opportunity
            </h1>
            <p className="text-xl text-gray-500 max-w-xl leading-relaxed mb-12">
              Empowering the next generation of Kontagora scholars. We handle the costs, you focus on your future.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#apply" className="bg-green-700 text-white px-10 py-5 rounded-[2rem] font-black uppercase tracking-widest text-sm flex items-center gap-3 hover:bg-green-800 transition active:scale-95 shadow-2xl shadow-green-100 group">
                Begin Application <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
            
            <div className="mt-16 flex items-center gap-10 opacity-40">
              <div className="flex flex-col">
                <span className="text-3xl font-black">500+</span>
                <span className="text-xs font-bold uppercase tracking-wider">Students Sponsored</span>
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-black">100%</span>
                <span className="text-xs font-bold uppercase tracking-wider">Free Service</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl relative group">
              <img 
                src="https://picsum.photos/seed/scholarship/800/1000" 
                alt="Students studying" 
                className="w-full h-full object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition duration-700" 
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-green-900/60 to-transparent flex items-end p-10">
                <div className="text-white">
                  <p className="font-black text-2xl uppercase tracking-tighter leading-none mb-1">Education First</p>
                  <p className="text-sm font-medium opacity-80">Supporting Kontagora Local Government</p>
                </div>
              </div>
            </div>
            {/* Floating Card */}
            <motion.div 
               animate={{ y: [0, -10, 0] }}
               transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
               className="absolute -bottom-10 -left-10 bg-white p-6 rounded-3xl shadow-2xl border border-gray-100 max-w-xs hidden md:block"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-green-700">
                   <ShieldCheck size={24} />
                </div>
                <div>
                   <p className="font-black uppercase tracking-widest text-[10px] text-green-700">Verified Process</p>
                   <p className="font-bold text-sm">Official USHE Portal</p>
                </div>
              </div>
              <p className="text-xs text-gray-500 leading-relaxed">
                Direct integration with regional NIN verification services for maximum security.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Info Grid */}
      <section className="py-32 bg-gray-50/50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12">
            <InfoCard 
              icon={<Clock size={28}/>} 
              title="Fast Processing" 
              desc="Applications are reviewed within 48 hours of submission by our committee."
            />
            <InfoCard 
              icon={<Globe size={28}/>} 
              title="Wide Reach" 
              desc="Open to all local governments within the Kontagora Niger State region."
            />
            <InfoCard 
              icon={<Award size={28}/>} 
              title="Full Coverage" 
              desc="We pay your full JAMB registration fee directly to authorized CBT centers."
            />
          </div>
        </div>
      </section>

      {/* Application Form Section */}
      <section id="apply" className="py-32 relative">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-black tracking-tighter uppercase mb-6">Student Registration</h2>
            <p className="text-gray-500 font-medium">Please fill every field carefully. Incomplete forms will be rejected.</p>
          </div>

          <motion.div
             initial={{ opacity: 0, y: 40 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="bg-white border-2 border-gray-100 rounded-[3rem] p-8 md:p-16 shadow-2xl relative overflow-hidden"
          >
            {/* Background Logo Watermark */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.02] pointer-events-none">
               <GraduationCap size={400} />
            </div>

            <form onSubmit={handleSubmit} className="space-y-12 relative z-10">
              <FormGroup title="Personal Information">
                <div className="grid md:grid-cols-2 gap-8">
                  <Input label="Full Name" placeholder="Surname First Name Middle Name" icon={<User size={18}/>} required />
                  <Input label="Date of Birth" type="date" icon={<Calendar size={18}/>} required />
                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 pl-4">Gender</label>
                    <select className="w-full bg-gray-50/80 border-2 border-transparent focus:border-green-700/20 focus:bg-white rounded-[1.5rem] px-6 py-4 transition-all duration-300 outline-none appearance-none cursor-pointer">
                      <option>Select Gender</option>
                      <option>Male</option>
                      <option>Female</option>
                    </select>
                  </div>
                  <Input label="NIN Number" placeholder="11-digit NIN" icon={<ShieldCheck size={18}/>} required />
                </div>
              </FormGroup>

              <FormGroup title="Contact Details">
                <div className="grid md:grid-cols-2 gap-8">
                  <Input label="Phone Number" placeholder="080..." type="tel" icon={<Phone size={18}/>} required />
                  <Input label="Email Address" placeholder="your@email.com" type="email" icon={<Mail size={18}/>} required />
                  <div className="md:col-span-2">
                    <Input label="Home Address" placeholder="Detailed residential address" icon={<MapPin size={18}/>} required />
                  </div>
                </div>
              </FormGroup>

              <FormGroup title="Academic & Origin">
                <div className="grid md:grid-cols-2 gap-8">
                  <Input label="State of Origin" placeholder="e.g. Niger State" icon={<Globe size={18}/>} required />
                  <Input label="Local Government Area" placeholder="e.g. Kontagora" icon={<MapPin size={18}/>} required />
                  <div className="md:col-span-2">
                    <Input label="Secondary School Name" placeholder="School you attended" icon={<School size={18}/>} required />
                  </div>
                  <Input label="Proposed Course" placeholder="e.g. Biochemistry" icon={<BookOpen size={18}/>} required />
                  <Input label="First Choice Institution" placeholder="University of choice" icon={<School size={18}/>} required />
                </div>
              </FormGroup>

              <FormGroup title="Guardian Information">
                <div className="grid md:grid-cols-2 gap-8">
                  <Input label="Guardian Name" placeholder="Full name" icon={<User size={18}/>} required />
                  <Input label="Guardian Phone" placeholder="080..." icon={<Phone size={18}/>} required />
                </div>
              </FormGroup>

              <FormGroup title="Document Upload">
                <div className="space-y-4">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 pl-4">Passport Photograph</label>
                  <div className="relative group">
                    <div className="flex flex-col items-center justify-center p-12 border-2 border-dashed border-gray-200 rounded-[2rem] bg-gray-50/50 group-hover:bg-green-50/50 group-hover:border-green-200 transition-all duration-300">
                      <Upload className="text-gray-400 group-hover:text-green-600 mb-4 transition" size={32} />
                      <p className="font-bold text-gray-600 mb-1">Select Passport Photo</p>
                      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">JPEG or PNG under 2MB</p>
                      <input type="file" className="absolute inset-0 opacity-0 cursor-pointer" />
                    </div>
                  </div>
                </div>
                <div className="mt-8 space-y-4">
                   <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 pl-4">Any Additional Information</label>
                   <textarea rows={4} className="w-full bg-gray-50/80 border-2 border-transparent focus:border-green-700/20 focus:bg-white rounded-[1.5rem] px-6 py-4 transition-all duration-300 outline-none resize-none" placeholder="Is there anything else the foundation should know?"></textarea>
                </div>
              </FormGroup>

              <div className="p-8 bg-green-50 rounded-[2rem] border border-green-100 text-green-900 flex gap-5 items-start">
                <input type="checkbox" required className="w-6 h-6 mt-1 rounded-lg accent-green-700 cursor-pointer" />
                <p className="text-sm font-bold leading-relaxed">
                  I solemnly declare that all provided information is true. I understand that any false declaration will lead to my disqualification and possible blacklisting from all future USHE Foundation scholarships.
                </p>
              </div>

              <div className="pt-8">
                <button type="submit" className="w-full bg-black text-white hover:bg-green-700 py-6 rounded-[2rem] font-black uppercase tracking-[0.2em] text-sm shadow-2xl transition-all duration-500 active:scale-95 flex items-center justify-center gap-4 group">
                  Submit Final Application <ArrowRight size={20} className="group-hover:translate-x-2 transition-transform" />
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-4 gap-20">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-10">
                <div className="bg-green-700 p-2 rounded-xl">
                  <GraduationCap size={24} />
                </div>
                <span className="font-black text-2xl tracking-tighter uppercase">USHE FOUNDATION</span>
              </div>
              <p className="text-gray-500 font-medium max-w-md leading-relaxed mb-10">
                A beacon of educational hope in the heart of Kontagora. Dedicated to breaking the barriers to higher education since 2018.
              </p>
              <div className="flex gap-4">
                 <SocialLink icon={<Globe size={20}/>} />
                 <SocialLink icon={<Mail size={20}/>} />
                 <SocialLink icon={<Phone size={20}/>} />
              </div>
            </div>

            <div>
              <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-green-600 mb-10">Quick Support</h4>
              <ul className="space-y-6 text-gray-400 font-bold uppercase text-[10px] tracking-widest">
                <li><a href="#" className="hover:text-white transition">Application Guide</a></li>
                <li><a href="#" className="hover:text-white transition">CBT Centers</a></li>
                <li><a href="#" className="hover:text-white transition">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition">Terms of use</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-green-600 mb-10">Our Region</h4>
              <address className="not-italic text-gray-400 font-bold leading-relaxed text-[10px] uppercase tracking-widest space-y-4">
                 <p>USHE Foundation Headquarters</p>
                 <p>Main Street, Area 1</p>
                 <p>Kontagora, Niger State</p>
                 <p className="text-white mt-4">support@ushefoundation.org</p>
              </address>
            </div>
          </div>

          <div className="mt-32 pt-10 border-t border-white/5 text-center">
            <p className="text-gray-600 text-[10px] font-black uppercase tracking-[0.4em]">© {new Date().getFullYear()} USHE FOUNDATION KONTAGORA • ALL RIGHTS RESERVED</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FormGroup({ title, children }: { title: string, children: React.ReactNode }) {
  return (
    <div className="space-y-8">
      <h3 className="text-xs font-black uppercase tracking-[0.3em] text-green-700 flex items-center gap-4">
        {title} <span className="h-[1px] flex-1 bg-gray-100"></span>
      </h3>
      {children}
    </div>
  );
}

function Input({ label, icon, ...props }: { label: string, icon: React.ReactNode } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="space-y-3">
      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 pl-4">{label}</label>
      <div className="relative group">
        <div className="absolute left-6 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-green-700 transition-colors duration-300">
          {icon}
        </div>
        <input 
          {...props} 
          className="w-full bg-gray-50/80 border-2 border-transparent focus:border-green-700/20 focus:bg-white rounded-[1.5rem] pl-14 pr-6 py-4 transition-all duration-300 outline-none placeholder:text-gray-300 font-medium"
        />
      </div>
    </div>
  );
}

function InfoCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="group">
      <div className="w-16 h-16 bg-white rounded-3xl shadow-xl flex items-center justify-center text-green-700 mb-8 border border-gray-100 group-hover:bg-green-700 group-hover:text-white transition-all duration-500 group-hover:scale-110 group-hover:rotate-6">
        {icon}
      </div>
      <h3 className="text-2xl font-black uppercase tracking-tighter mb-4">{title}</h3>
      <p className="text-gray-500 leading-relaxed font-medium">{desc}</p>
    </div>
  );
}

function SocialLink({ icon }: { icon: React.ReactNode }) {
  return (
    <a href="#" className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-gray-500 hover:bg-green-700 hover:text-white transition-all duration-300">
      {icon}
    </a>
  );
}
