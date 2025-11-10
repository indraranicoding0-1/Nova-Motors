// FIX: Import React to use React.createElement.
import React from 'react';
import type { Car, Benefit, Testimonial } from './types';
import { ShieldCheckIcon, ZapIcon, CurrencyDollarIcon, StarIcon } from './components/Icons';

export const CARS: Car[] = [
  {
    name: 'Nova Pulsar',
    price: '$89,990',
    image: 'https://picsum.photos/seed/pulsar/800/600',
    specs: {
      engine: 'Dual Motor AWD',
      hp: '670 hp',
      mpg: '358 mi range',
    },
  },
  {
    name: 'Nova Equinox',
    price: '$45,500',
    image: 'https://picsum.photos/seed/equinox/800/600',
    specs: {
      engine: 'Single Motor RWD',
      hp: '280 hp',
      mpg: '310 mi range',
    },
  },
  {
    name: 'Nova Apex',
    price: '$120,000',
    image: 'https://picsum.photos/seed/apex/800/600',
    specs: {
      engine: 'Tri-Motor AWD',
      hp: '1,020 hp',
      mpg: '520 mi range',
    },
  },
  {
    name: 'Nova Terra',
    price: '$79,900',
    image: 'https://picsum.photos/seed/terra/800/600',
    specs: {
      engine: 'Dual Motor AWD',
      hp: '600 hp',
      mpg: '330 mi range',
    },
  },
   {
    name: 'Nova Comet',
    price: '$38,990',
    image: 'https://picsum.photos/seed/comet/800/600',
    specs: {
      engine: 'Single Motor FWD',
      hp: '255 hp',
      mpg: '280 mi range',
    },
  },
  {
    name: 'Nova Orion',
    price: '$62,490',
    image: 'https://picsum.photos/seed/orion/800/600',
    specs: {
      engine: 'Dual Motor AWD',
      hp: '480 hp',
      mpg: '315 mi range',
    },
  },
];

// FIX: Replaced JSX with React.createElement as JSX is not supported in .ts files.
export const BENEFITS: Benefit[] = [
  {
    icon: React.createElement(ZapIcon),
    title: 'Peak Performance',
    description: 'Experience exhilarating acceleration and responsive handling with our advanced electric powertrains.',
  },
  {
    icon: React.createElement(ShieldCheckIcon),
    title: 'Unmatched Safety',
    description: 'Our vehicles are engineered with a state-of-the-art safety suite to protect you and your loved ones.',
  },
  {
    icon: React.createElement(CurrencyDollarIcon),
    title: 'Affordable Luxury',
    description: 'Premium features and cutting-edge technology come standard, offering unparalleled value.',
  },
  {
    icon: React.createElement(StarIcon),
    title: 'Top-Rated Service',
    description: 'From purchase to maintenance, our team is dedicated to providing an exceptional ownership experience.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
    {
        quote: "The Nova Pulsar is hands down the best car I've ever owned. The performance is mind-blowing, and the technology feels like it's from the future. I'm a customer for life!",
        author: 'Sarah Johnson',
        role: 'Tech Entrepreneur',
        avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026704d'
    },
    {
        quote: "I was looking for a safe and reliable family SUV, and the Nova Terra exceeded all my expectations. It's spacious, comfortable, and the peace of mind from its safety features is priceless.",
        author: 'Michael Chen',
        role: 'Architect',
        avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026705d'
    },
    {
        quote: "As a driving enthusiast, the Nova Apex is a dream come true. The acceleration is addictive, and it handles like it's on rails. It turns heads everywhere I go.",
        author: 'Elena Rodriguez',
        role: 'Graphic Designer',
        avatar: 'https://i.pravatar.cc/150?u=a042581f4e29026706d'
    }
];