
import React from 'react';

export interface Car {
  name: string;
  price: string;
  image: string;
  specs: {
    engine: string;
    hp: string;
    mpg: string;
  };
}

export interface Benefit {
  icon: React.ReactNode;
  title: string;
  description: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  avatar: string;
}