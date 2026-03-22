import { Service, Doctor, Testimonial } from './types';

export const DENTAL_SERVICES: Service[] = [
  {
    id: 'teeth-cleaning',
    title: 'Teeth Cleaning',
    description: 'Professional cleaning to remove plaque and tartar, ensuring healthy gums and a bright smile.',
    benefits: ['Prevents cavities', 'Freshens breath', 'Removes stains'],
    price: 'Starting from ₹1,500',
    category: 'dental',
    icon: 'Sparkles'
  },
  {
    id: 'root-canal',
    title: 'Root Canal Treatment',
    description: 'Advanced endodontic therapy to save damaged teeth and eliminate pain.',
    benefits: ['Pain relief', 'Saves natural tooth', 'Prevents infection spread'],
    price: 'Starting from ₹4,500',
    category: 'dental',
    icon: 'ShieldCheck'
  },
  {
    id: 'dental-implants',
    title: 'Dental Implants',
    description: 'Permanent solution for missing teeth that look and feel completely natural.',
    benefits: ['Restores chewing ability', 'Prevents bone loss', 'Long-lasting solution'],
    price: 'Starting from ₹25,000',
    category: 'dental',
    icon: 'Anchor'
  },
  {
    id: 'braces-aligners',
    title: 'Braces & Aligners',
    description: 'Straighten your teeth with traditional braces or modern clear aligners.',
    benefits: ['Corrects bite issues', 'Improves aesthetics', 'Easier cleaning'],
    price: 'Starting from ₹35,000',
    category: 'dental',
    icon: 'Smile'
  },
  {
    id: 'cosmetic-dentistry',
    title: 'Cosmetic Dentistry',
    description: 'Enhance your smile with teeth whitening, veneers, and smile makeovers.',
    benefits: ['Boosts confidence', 'Customized results', 'Youthful appearance'],
    price: 'Starting from ₹5,000',
    category: 'dental',
    icon: 'Star'
  }
];

export const PHYSIO_SERVICES: Service[] = [
  {
    id: 'pain-management',
    title: 'Pain Management',
    description: 'Specialized therapies to alleviate chronic and acute pain without heavy medication.',
    benefits: ['Reduced inflammation', 'Improved mobility', 'Drug-free relief'],
    price: 'Starting from ₹800/session',
    category: 'physio',
    icon: 'Activity'
  },
  {
    id: 'sports-injury-rehab',
    title: 'Sports Injury Rehab',
    description: 'Targeted recovery programs for athletes to return to their peak performance safely.',
    benefits: ['Faster recovery', 'Prevents re-injury', 'Strength building'],
    price: 'Starting from ₹1,000/session',
    category: 'physio',
    icon: 'Trophy'
  },
  {
    id: 'post-surgery-recovery',
    title: 'Post-Surgery Recovery',
    description: 'Guided rehabilitation to regain strength and function after surgical procedures.',
    benefits: ['Safe progression', 'Reduced scar tissue', 'Optimal healing'],
    price: 'Starting from ₹1,200/session',
    category: 'physio',
    icon: 'HeartPulse'
  },
  {
    id: 'back-neck-therapy',
    title: 'Back & Neck Therapy',
    description: 'Corrective exercises and manual therapy for spinal health and posture improvement.',
    benefits: ['Posture correction', 'Relieves tension', 'Long-term spinal health'],
    price: 'Starting from ₹900/session',
    category: 'physio',
    icon: 'Stethoscope'
  },
  {
    id: 'home-physiotherapy',
    title: 'Home Physiotherapy',
    description: 'Professional physiotherapy care in the comfort of your own home for maximum convenience.',
    benefits: ['Comfort of home', 'Personalized attention', 'Saves travel time'],
    price: 'Starting from ₹1,500/session',
    category: 'physio',
    icon: 'Home'
  }
];

export const DOCTORS: Doctor[] = [
  {
    id: 'dr-syeda',
    name: 'Dr. Syeda Siddiqua',
    specialty: 'Lead Healthcare Specialist',
    description: 'Expert in both dental care and physiotherapy rehabilitation, providing holistic healthcare solutions.',
    category: 'dental'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Anjali Rao',
    text: 'The dental implant procedure was surprisingly painless. Dr. Syeda Siddiqua is truly an expert. Highly recommend this clinic!',
    rating: 5,
    service: 'Dental Implants'
  },
  {
    id: 't2',
    name: 'Karthik M.',
    text: 'Recovered from my ACL injury much faster than expected thanks to the personalized physio sessions here.',
    rating: 5,
    service: 'Sports Rehab'
  },
  {
    id: 't3',
    name: 'Suresh Kumar',
    text: 'Very professional staff and clean environment. The home physio service was a lifesaver for my elderly father.',
    rating: 5,
    service: 'Home Physiotherapy'
  }
];
