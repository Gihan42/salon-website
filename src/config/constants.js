// Site-wide constants for Salon Trim
import gallery1 from '../assets/images/gallery1.png';
import gallery2 from '../assets/images/gallery2.png';
import gallery3 from '../assets/images/gallery3.png';
import gallery4 from '../assets/images/gallery4.png';
import gallery5 from '../assets/images/gallery5.png';
import gallery6 from '../assets/images/gallery6.png';

import team1 from '../assets/images/team1.png';
import team2 from '../assets/images/team2.png';
import team3 from '../assets/images/team3.png';
import team4 from '../assets/images/team4.png';

export const SALON_NAME = 'Salon Trim';
export const SALON_TAGLINE = 'Where Luxury Meets Precision';
export const SALON_PHONE = '+94 77 123 4567';
export const SALON_EMAIL = 'hello@salontrim.lk';
export const SALON_ADDRESS = '1D,Samaraweera place,Weligama.(In front of bus stand), Weligama,Sri Lanka,81700';
export const SALON_HOURS = {
  weekdays: 'Mon – Fri: 9:00 AM – 8:00 PM',
  saturday: 'Saturday: 8:00 AM – 9:00 PM',
  sunday: 'Sunday: 10:00 AM – 6:00 PM',
};

export const SALON_COORDINATES = { lat: 5.9735278, lng: 80.4292273 };

export const SOCIAL_LINKS = {
  instagram: 'https://instagram.com/salontrim',
  facebook: 'https://facebook.com/salontrim',
  tiktok: 'https://tiktok.com/@salontrim',
  whatsapp: `https://wa.me/94771234567`,
};

export const SERVICES = [
  {
    id: 1,
    category: 'Haircuts',
    icon: '✂️',
    items: [
      { name: 'Classic Haircut', price: 1500, duration: '30 min', description: 'Clean, precise scissor cut tailored to your style.' },
      { name: 'Fade Haircut', price: 2000, duration: '45 min', description: 'Smooth gradient fade — skin to full. Pure artistry.' },
      { name: 'Designer Cut', price: 2500, duration: '60 min', description: 'Bespoke cut designed around your facial structure.' },
    ],
  },
  {
    id: 2,
    category: 'Beard Services',
    icon: '🪒',
    items: [
      { name: 'Beard Trim', price: 800, duration: '20 min', description: 'Precision sculpting to define your beard lines.' },
      { name: 'Hot Towel Shave', price: 1800, duration: '45 min', description: 'Traditional straight razor shave with hot towel ritual.' },
      { name: 'Beard Design', price: 1200, duration: '30 min', description: 'Custom beard shape tailored to your face.' },
    ],
  },
  {
    id: 3,
    category: 'Premium Treatments',
    icon: '💎',
    items: [
      { name: 'Hair & Beard Combo', price: 3000, duration: '75 min', description: 'Complete grooming experience — cut, fade & beard.' },
      { name: 'Scalp Treatment', price: 2200, duration: '45 min', description: 'Deep scalp massage with premium nourishing oil.' },
      { name: 'VIP Package', price: 5000, duration: '120 min', description: 'Full luxury experience: cut, shave, facial & massage.' },
    ],
  },
];

export const TEAM = [
  {
    id: 1,
    name: 'Arjun Fernando',
    role: 'Master Barber & Founder',
    experience: '15 Years',
    speciality: 'Classic Cuts & Fades',
    image: team1,
  },
  {
    id: 2,
    name: 'Kasun Perera',
    role: 'Senior Barber',
    experience: '10 Years',
    speciality: 'Beard Sculpting & Design',
    image: team2,
  },
  {
    id: 3,
    name: 'Nimasha Silva',
    role: 'Hair Stylist',
    experience: '8 Years',
    speciality: 'Color & Treatments',
    image: team3,
  },
  {
    id: 4,
    name: 'Roshan Jayaweera',
    role: 'Senior Barber',
    experience: '12 Years',
    speciality: 'Premium Shaves & Fades',
    image: team4,
  },
];

export const STATS = [
  { label: 'Years of Excellence', value: 12, suffix: '+' },
  { label: 'Happy Clients', value: 15000, suffix: '+' },
  { label: 'Expert Stylists', value: 8, suffix: '' },
  { label: 'Awards Won', value: 24, suffix: '' },
];

export const GALLERY_IMAGES = [
  { id: 1, src: gallery1, alt: 'Perfect Fade Haircut' },
  { id: 2, src: gallery2, alt: 'Premium Grooming Tools' },
  { id: 3, src: gallery3, alt: 'Beard Grooming' },
  { id: 4, src: gallery4, alt: 'Luxury Barber Chair' },
  { id: 5, src: gallery5, alt: 'Hot Towel Shave' },
  { id: 6, src: gallery6, alt: 'Salon Reception' },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Chamara Wickramasinghe',
    role: 'Business Executive',
    avatar: 'CW',
    rating: 5,
    text: 'Absolutely the finest grooming experience I have ever had. Arjun\'s attention to detail is unparalleled. My fade was so clean it looked like a work of art.',
  },
  {
    id: 2,
    name: 'Dilshan Rajapaksa',
    role: 'Entrepreneur',
    avatar: 'DR',
    rating: 5,
    text: 'The VIP package is worth every rupee. From the moment you walk in, you feel like royalty. The hot towel shave alone is worth the trip.',
  },
  {
    id: 3,
    name: 'Pradeep Kumara',
    role: 'Marketing Director',
    avatar: 'PK',
    rating: 5,
    text: 'Salon Trim has completely changed my grooming game. The ambience, the service, the skill — everything is 10/10. I won\'t go anywhere else.',
  },
  {
    id: 4,
    name: 'Ruwan Mendis',
    role: 'Software Engineer',
    avatar: 'RM',
    rating: 5,
    text: 'Outstanding service every single time. Kasun knows exactly what I want without me having to explain much. True professionals.',
  },
];

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Team', href: '#team' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];
