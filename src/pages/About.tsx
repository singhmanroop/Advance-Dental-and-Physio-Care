import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Target, Eye, Users } from 'lucide-react';
import { DOCTORS } from '../constants';

const About = () => {
  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="bg-accent py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-display font-bold text-slate-900 mb-6"
          >
            About Advance Dental & Physio Care
          </motion.h1>
          <p className="text-lg text-slate-600 max-w-3xl mx-auto">
            Dedicated to providing the highest quality healthcare with a personal touch. 
            Our multi-disciplinary clinic brings together experts in dentistry and 
            physiotherapy to offer comprehensive wellness solutions.
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100">
              <div className="w-14 h-14 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-6">
                <Target size={32} />
              </div>
              <h2 className="text-2xl font-display font-bold text-slate-900 mb-4">Our Mission</h2>
              <p className="text-slate-600 leading-relaxed">
                To restore health and confidence through advanced treatments, 
                compassionate care, and patient education. We strive to make 
                premium healthcare accessible and comfortable for everyone in our community.
              </p>
            </div>
            <div className="bg-white p-10 rounded-3xl shadow-sm border border-slate-100">
              <div className="w-14 h-14 bg-secondary/10 text-secondary rounded-2xl flex items-center justify-center mb-6">
                <Eye size={32} />
              </div>
              <h2 className="text-2xl font-display font-bold text-slate-900 mb-4">Our Vision</h2>
              <p className="text-slate-600 leading-relaxed">
                To be the leading multi-specialty clinic in Bengaluru, recognized 
                for clinical excellence, innovation in treatment techniques, and 
                exceptional patient outcomes in both dental and physical rehabilitation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl font-display font-bold text-slate-900 mb-6">Our Journey</h2>
              <p className="text-slate-600 mb-6 leading-relaxed">
                Founded in 2010, Advance Dental and Physio Care started with a simple 
                goal: to provide integrated healthcare where patients could address 
                both their oral health and physical rehabilitation needs in one place.
              </p>
              <p className="text-slate-600 mb-8 leading-relaxed">
                Over the last decade, we have grown from a small practice to a 
                state-of-the-art facility equipped with the latest medical technology. 
                Our team has expanded, but our commitment to personalized, 
                patient-centric care remains unchanged.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="bg-white p-4 rounded-2xl border border-slate-100">
                  <p className="text-3xl font-display font-bold text-primary">15+</p>
                  <p className="text-sm text-slate-500">Years Experience</p>
                </div>
                <div className="bg-white p-4 rounded-2xl border border-slate-100">
                  <p className="text-3xl font-display font-bold text-secondary">10k+</p>
                  <p className="text-sm text-slate-500">Happy Patients</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-display font-bold text-slate-900 mb-4">Our Core Values</h2>
            <p className="text-slate-600">The principles that guide everything we do.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Integrity', desc: 'Honest and transparent communication with every patient.' },
              { title: 'Excellence', desc: 'Striving for the highest standards in clinical outcomes.' },
              { title: 'Empathy', desc: 'Understanding and respecting the unique needs of each patient.' },
              { title: 'Innovation', desc: 'Embracing new technologies for better, faster healing.' }
            ].map((value, i) => (
              <div key={i} className="text-center p-6">
                <div className="w-12 h-12 bg-accent text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <ShieldCheck size={24} />
                </div>
                <h3 className="font-bold text-slate-900 mb-2">{value.title}</h3>
                <p className="text-sm text-slate-600">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-display font-bold mb-4">Our Leadership Team</h2>
            <p className="text-slate-400">Expert doctors leading our dental and physiotherapy departments.</p>
          </div>
          <div className="grid grid-cols-1 gap-12 max-w-2xl mx-auto">
            {DOCTORS.map((doctor) => (
              <div key={doctor.id} className="bg-white/5 backdrop-blur-sm p-8 rounded-3xl border border-white/10 text-center">
                <h3 className="text-3xl font-display font-bold mb-1">{doctor.name}</h3>
                <p className="text-primary font-semibold text-lg mb-4">{doctor.specialty}</p>
                <p className="text-slate-300 leading-relaxed">{doctor.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
