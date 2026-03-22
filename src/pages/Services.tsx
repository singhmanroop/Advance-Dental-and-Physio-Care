import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Sparkles, Activity, ArrowRight, HeartPulse, Stethoscope, Home, Trophy, Anchor, Smile, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { DENTAL_SERVICES, PHYSIO_SERVICES } from '../constants';

const iconMap: { [key: string]: any } = {
  Sparkles,
  ShieldCheck,
  Anchor,
  Smile,
  Star,
  Activity,
  Trophy,
  HeartPulse,
  Stethoscope,
  Home
};

const Services = () => {
  const [activeTab, setActiveTab] = useState<'dental' | 'physio'>('dental');

  return (
    <div className="pt-24">
      {/* Header */}
      <section className="bg-slate-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6"
          >
            Our Specialized Services
          </motion.h1>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto mb-10">
            Comprehensive healthcare solutions tailored to your needs. 
            Select a category to explore our specialized treatments.
          </p>

          {/* Tabs */}
          <div className="flex justify-center p-1 bg-white rounded-full shadow-md max-w-md mx-auto border border-slate-100">
            <button
              onClick={() => setActiveTab('dental')}
              className={`flex-1 py-3 px-6 rounded-full font-bold transition-all duration-300 flex items-center justify-center space-x-2 ${activeTab === 'dental' ? 'bg-primary text-white shadow-lg' : 'text-slate-500 hover:text-primary'}`}
            >
              <Sparkles size={18} />
              <span>Dental Care</span>
            </button>
            <button
              onClick={() => setActiveTab('physio')}
              className={`flex-1 py-3 px-6 rounded-full font-bold transition-all duration-300 flex items-center justify-center space-x-2 ${activeTab === 'physio' ? 'bg-secondary text-white shadow-lg' : 'text-slate-500 hover:text-secondary'}`}
            >
              <Activity size={18} />
              <span>Physiotherapy</span>
            </button>
          </div>
        </div>
      </section>

      {/* Services List */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-16">
            {(activeTab === 'dental' ? DENTAL_SERVICES : PHYSIO_SERVICES).map((service, idx) => {
              const Icon = iconMap[service.icon] || ShieldCheck;
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className={`flex flex-col lg:flex-row gap-12 items-center ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
                >
                  <div className="w-full">
                    <div className={`w-20 h-20 rounded-3xl flex items-center justify-center mb-8 ${activeTab === 'dental' ? 'bg-accent text-primary' : 'bg-physio text-secondary'}`}>
                      <Icon size={40} />
                    </div>
                    <h2 className="text-3xl font-display font-bold text-slate-900 mb-4">{service.title}</h2>
                    <p className="text-slate-600 text-lg mb-8 leading-relaxed">
                      {service.description}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                      {service.benefits.map((benefit, i) => (
                        <div key={i} className="flex items-center space-x-3 text-slate-700">
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${activeTab === 'dental' ? 'bg-primary/10 text-primary' : 'bg-secondary/10 text-secondary'}`}>
                            <ShieldCheck size={14} />
                          </div>
                          <span className="text-sm font-medium">{benefit}</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex items-center justify-between p-6 bg-slate-50 rounded-2xl border border-slate-100">
                      <div>
                        <p className="text-xs text-slate-500 uppercase tracking-widest font-bold mb-1">Price Estimate</p>
                        <p className="text-xl font-bold text-slate-900">{service.price}</p>
                      </div>
                      <Link to="/appointment" className={activeTab === 'dental' ? 'btn-primary' : 'btn-secondary'}>
                        Book Now
                      </Link>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={`py-20 ${activeTab === 'dental' ? 'bg-primary' : 'bg-secondary'} text-white`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">Not sure which treatment is right for you?</h2>
          <p className="text-white/80 text-lg mb-10 max-w-2xl mx-auto">
            Book a consultation with our specialists today and get a personalized treatment plan.
          </p>
          <Link to="/appointment" className="bg-white text-slate-900 px-8 py-4 rounded-full font-bold hover:bg-slate-100 transition-all shadow-xl inline-flex items-center space-x-2">
            <span>Schedule a Consultation</span>
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Services;
