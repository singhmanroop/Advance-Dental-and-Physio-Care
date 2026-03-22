import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Clock, User, Phone, Mail, CheckCircle, ArrowRight, Stethoscope } from 'lucide-react';
import { Link } from 'react-router-dom';

const Appointment = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    service: 'dental',
    date: '',
    time: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  if (submitted) {
    return (
      <div className="pt-32 pb-24 px-4">
        <div className="max-w-2xl mx-auto bg-white p-12 rounded-3xl shadow-xl border border-slate-100 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-8"
          >
            <CheckCircle size={48} />
          </motion.div>
          <h1 className="text-3xl font-display font-bold text-slate-900 mb-4">Appointment Requested!</h1>
          <p className="text-slate-600 mb-8 leading-relaxed">
            Thank you, <span className="font-bold text-slate-900">{formData.name}</span>. 
            We have received your request for a <span className="font-bold text-slate-900">{formData.service}</span> consultation 
            on <span className="font-bold text-slate-900">{formData.date}</span> at <span className="font-bold text-slate-900">{formData.time}</span>. 
            Our team will call you shortly to confirm your slot.
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 justify-center">
            <Link to="/" className="btn-primary">
              Return Home
            </Link>
            <button 
              onClick={() => setSubmitted(false)}
              className="text-slate-500 font-bold hover:text-primary transition-colors"
            >
              Book Another Appointment
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-24">
      {/* Header */}
      <section className="bg-accent py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6">Book an Appointment</h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Take the first step towards better health. Fill out the form below 
            and our team will get back to you within 2 hours.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Info Column */}
            <div className="lg:col-span-1 space-y-12">
              <div>
                <h3 className="text-2xl font-display font-bold text-slate-900 mb-6">Why Book Online?</h3>
                <ul className="space-y-6">
                  {[
                    { icon: Clock, title: 'Quick & Easy', desc: 'Takes less than 2 minutes to fill.' },
                    { icon: Calendar, title: 'Preferred Slots', desc: 'Choose a time that works best for you.' },
                    { icon: Phone, title: 'Priority Callback', desc: 'Online requests are handled with priority.' }
                  ].map((item, i) => (
                    <li key={i} className="flex items-start space-x-4">
                      <div className="w-10 h-10 bg-primary/10 text-primary rounded-lg flex items-center justify-center shrink-0">
                        <item.icon size={20} />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 text-sm">{item.title}</h4>
                        <p className="text-slate-500 text-xs">{item.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-slate-900 text-white p-8 rounded-3xl">
                <h4 className="font-display font-bold text-xl mb-4">Emergency?</h4>
                <p className="text-slate-400 text-sm mb-6">For urgent dental pain or acute injuries, please call us directly.</p>
                <a href="tel:08050117276" className="flex items-center space-x-3 text-primary font-bold text-lg">
                  <Phone size={24} />
                  <span>080501 17276</span>
                </a>
              </div>
            </div>

            {/* Form Column */}
            <div className="lg:col-span-2">
              <div className="bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-slate-100">
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Name */}
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-bold text-slate-700 flex items-center space-x-2">
                        <User size={16} className="text-primary" />
                        <span>Full Name</span>
                      </label>
                      <input
                        required
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                      />
                    </div>

                    {/* Phone */}
                    <div className="space-y-2">
                      <label htmlFor="phone" className="text-sm font-bold text-slate-700 flex items-center space-x-2">
                        <Phone size={16} className="text-primary" />
                        <span>Phone Number</span>
                      </label>
                      <input
                        required
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 00000 00000"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                      />
                    </div>

                    {/* Email */}
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-bold text-slate-700 flex items-center space-x-2">
                        <Mail size={16} className="text-primary" />
                        <span>Email Address</span>
                      </label>
                      <input
                        required
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                      />
                    </div>

                    {/* Service */}
                    <div className="space-y-2">
                      <label htmlFor="service" className="text-sm font-bold text-slate-700 flex items-center space-x-2">
                        <Stethoscope size={16} className="text-primary" />
                        <span>Service Required</span>
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-white"
                      >
                        <option value="dental">Dental Consultation</option>
                        <option value="physio">Physiotherapy Session</option>
                        <option value="both">General Wellness Check</option>
                      </select>
                    </div>

                    {/* Date */}
                    <div className="space-y-2">
                      <label htmlFor="date" className="text-sm font-bold text-slate-700 flex items-center space-x-2">
                        <Calendar size={16} className="text-primary" />
                        <span>Preferred Date</span>
                      </label>
                      <input
                        required
                        type="date"
                        id="date"
                        name="date"
                        value={formData.date}
                        onChange={handleChange}
                        min={new Date().toISOString().split('T')[0]}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                      />
                    </div>

                    {/* Time */}
                    <div className="space-y-2">
                      <label htmlFor="time" className="text-sm font-bold text-slate-700 flex items-center space-x-2">
                        <Clock size={16} className="text-primary" />
                        <span>Preferred Time</span>
                      </label>
                      <select
                        id="time"
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all bg-white"
                      >
                        <option value="">Select a slot</option>
                        <option value="09:00 AM">09:00 AM</option>
                        <option value="10:00 AM">10:00 AM</option>
                        <option value="11:00 AM">11:00 AM</option>
                        <option value="12:00 PM">12:00 PM</option>
                        <option value="02:00 PM">02:00 PM</option>
                        <option value="03:00 PM">03:00 PM</option>
                        <option value="04:00 PM">04:00 PM</option>
                        <option value="05:00 PM">05:00 PM</option>
                        <option value="06:00 PM">06:00 PM</option>
                        <option value="07:00 PM">07:00 PM</option>
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-bold text-slate-700">Additional Notes (Optional)</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your symptoms or specific requirements..."
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
                    ></textarea>
                  </div>

                  <button
                    disabled={loading}
                    type="submit"
                    className={`w-full btn-primary flex items-center justify-center space-x-2 py-4 text-lg ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
                  >
                    {loading ? (
                      <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    ) : (
                      <>
                        <span>Confirm Appointment Request</span>
                        <ArrowRight size={20} />
                      </>
                    )}
                  </button>
                  <p className="text-center text-xs text-slate-400">
                    By submitting this form, you agree to our privacy policy and terms of service.
                  </p>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Appointment;
