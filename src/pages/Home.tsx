import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, ShieldCheck, Clock, MapPin, Star, UserCheck, Sparkles, Activity, Phone, HeartPulse } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TESTIMONIALS, DOCTORS } from '../constants';

const Home = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="inline-block px-4 py-1.5 bg-accent text-primary font-semibold text-sm rounded-full mb-6">
                Bengaluru's Trusted Healthcare Partner
              </span>
              <h1 className="text-5xl md:text-6xl font-display font-bold text-slate-900 leading-tight mb-6">
                Your Health & Smile, <br />
                <span className="text-primary">Our Priority</span>
              </h1>
              <p className="text-lg text-slate-600 mb-10 leading-relaxed">
                Experience world-class dental and physiotherapy care under one roof. 
                Our team of specialists uses advanced technology to ensure you get 
                the best treatment possible.
              </p>
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
                <Link to="/appointment" className="btn-primary flex items-center justify-center space-x-2">
                  <span>Book Appointment</span>
                  <ArrowRight size={18} />
                </Link>
                <Link to="/services" className="btn-outline flex items-center justify-center">
                  Explore Services
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 1 }}
              className="mt-12 flex items-center space-x-8"
            >
              <div className="text-sm">
                <div className="flex items-center text-yellow-400 mb-1">
                  {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={14} fill="currentColor" />)}
                </div>
                <p className="text-slate-600 font-medium">5,000+ Happy Patients</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Overview Split */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-4">Our Specializations</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              We offer comprehensive care across two major healthcare domains, 
              ensuring a holistic approach to your well-being.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Dental Card */}
            <motion.div
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 group"
            >
              <div className="w-16 h-16 bg-accent text-primary rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                <Sparkles size={32} />
              </div>
              <h3 className="text-2xl font-display font-bold text-slate-900 mb-4">Dental Care</h3>
              <p className="text-slate-600 mb-8">
                From routine checkups to advanced implants, we provide complete 
                oral healthcare solutions for all ages.
              </p>
              <ul className="space-y-3 mb-8">
                {['Teeth Whitening', 'Root Canal', 'Implants', 'Braces'].map((s) => (
                  <li key={s} className="flex items-center text-sm text-slate-700">
                    <ShieldCheck size={16} className="text-primary mr-2" />
                    {s}
                  </li>
                ))}
              </ul>
              <Link to="/services" className="text-primary font-semibold flex items-center hover:underline">
                View All Dental Services <ArrowRight size={16} className="ml-2" />
              </Link>
            </motion.div>

            {/* Physio Card */}
            <motion.div
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 group"
            >
              <div className="w-16 h-16 bg-physio text-secondary rounded-2xl flex items-center justify-center mb-6 group-hover:bg-secondary group-hover:text-white transition-colors">
                <Activity size={32} />
              </div>
              <h3 className="text-2xl font-display font-bold text-slate-900 mb-4">Physiotherapy</h3>
              <p className="text-slate-600 mb-8">
                Expert rehabilitation and pain management therapies to help you 
                regain mobility and live pain-free.
              </p>
              <ul className="space-y-3 mb-8">
                {['Sports Rehab', 'Pain Management', 'Post-Surgery', 'Home Care'].map((s) => (
                  <li key={s} className="flex items-center text-sm text-slate-700">
                    <ShieldCheck size={16} className="text-secondary mr-2" />
                    {s}
                  </li>
                ))}
              </ul>
              <Link to="/services" className="text-secondary font-semibold flex items-center hover:underline">
                View All Physio Services <ArrowRight size={16} className="ml-2" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-8">
                Why Patients Trust <br />
                <span className="text-primary">Advance Care</span>
              </h2>
              <div className="space-y-8">
                {[
                  { icon: UserCheck, title: 'Experienced Doctors', desc: 'Our specialists have over 15+ years of clinical experience.' },
                  { icon: Sparkles, title: 'Advanced Equipment', desc: 'We use the latest diagnostic and treatment technology.' },
                  { icon: HeartPulse, title: 'Personalized Care', desc: 'Every treatment plan is customized to your specific needs.' },
                  { icon: MapPin, title: 'Convenient Location', desc: 'Located in the heart of Bengaluru with easy accessibility.' }
                ].map((item, idx) => (
                  <div key={idx} className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-accent text-primary rounded-xl flex items-center justify-center shrink-0">
                      <item.icon size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 mb-1">{item.title}</h4>
                      <p className="text-slate-600 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-2xl shadow-xl border border-slate-100 hidden md:block">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center">
                    <Clock size={24} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 uppercase tracking-wider font-bold">Working Hours</p>
                    <p className="font-bold text-slate-900">Mon - Sat: 9AM - 8PM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Doctors Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-4">Meet Our Specialists</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Highly qualified professionals dedicated to your health and recovery.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-12 max-w-2xl mx-auto">
            {DOCTORS.map((doctor) => (
              <div key={doctor.id} className="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 text-center p-8">
                <h3 className="text-2xl font-bold text-slate-900 mb-1">{doctor.name}</h3>
                <p className="text-primary font-semibold text-lg mb-4">{doctor.specialty}</p>
                <p className="text-slate-600 mb-6">{doctor.description}</p>
                <Link to="/appointment" className="text-sm font-bold text-slate-900 hover:text-primary transition-colors">
                  Book Consultation
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-4">Patient Stories</h2>
            <p className="text-slate-600">Hear what our patients have to say about their experience.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-accent p-8 rounded-3xl relative">
                <div className="flex text-yellow-400 mb-4">
                  {[...Array(t.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-slate-700 italic mb-6">"{t.text}"</p>
                <div>
                  <p className="font-bold text-slate-900">{t.name}</p>
                  <p className="text-xs text-primary font-semibold uppercase tracking-wider">{t.service}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Preview */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-8">Visit Our Clinic</h2>
              <div className="space-y-6 mb-10">
                <div className="flex items-start space-x-4">
                  <MapPin className="text-primary shrink-0" />
                  <p>4th Cross Rd, 2nd Phase, Sri Balaji Krupa Layout, RK Hegde Nagar, Bengaluru, Karnataka 560077</p>
                </div>
                <div className="flex items-center space-x-4">
                  <Phone className="text-primary shrink-0" />
                  <p>080501 17276</p>
                </div>
                <div className="flex items-center space-x-4">
                  <Clock className="text-primary shrink-0" />
                  <p>Mon - Sat: 9:00 AM - 8:00 PM</p>
                </div>
              </div>
              <Link to="/contact" className="btn-primary inline-block">
                Get Directions
              </Link>
            </div>
            <div className="h-80 rounded-3xl overflow-hidden grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.123456789012!2d77.6326!3d13.0623!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae19a629d5c8d3%3A0xabcdef1234567890!2sRK%20Hegde%20Nagar%2C%20Bengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1625000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
