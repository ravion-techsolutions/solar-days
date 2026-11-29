import modernHomeImage from '../assets/images/Modern Solar-Powered Tropical Home.png';
import tropicalRooftopsImage from '../assets/images/Solar Rooftops Among Tropical Palms.png';
import tropicalSolarFarmImage from '../assets/images/Tropical Solar Farm and Factory.png';
import moduleImage from '../assets/images/Symmetrical Solar Panel Display.png';
import waterHeaterImage from '../assets/images/Racold Solar Rooftop Installation.png';
import waterTankImage from '../assets/images/Hydro Pure Rooftop Water Tank.png';

export const products = [
  {
    id: 'residential-rooftop-solar',
    title: 'Residential Rooftop Solar',
    description:
      'A rooftop solar conversation shaped around your home, available roof area and the way your household uses electricity.',
    suitable: 'Houses, apartments and villas',
    points: ['Site and roof discussion', 'System options explained in plain language', 'Clear next steps before you decide'],
    image: modernHomeImage,
    alt: 'Modern solar-powered tropical home',
  },
  {
    id: 'commercial-rooftop-solar',
    title: 'Commercial Rooftop Solar',
    description:
      'Solar options for shops, offices and commercial buildings, with the conversation focused on your site and energy use.',
    suitable: 'Shops, offices and commercial buildings',
    points: ['Rooftop suitability discussion', 'Residential and commercial use cases', 'Enquiry support from first contact'],
    image: tropicalRooftopsImage,
    alt: 'Solar rooftops among tropical palms',
  },
  {
    id: 'industrial-solar-arrays',
    title: 'Industrial Solar Arrays',
    description:
      'An overview of larger solar installations and how wide-area panel arrays can form part of a long-term energy plan.',
    suitable: 'Industrial sites and large properties',
    points: ['Large-format solar imagery for reference', 'Scalable system conversations', 'Site-specific guidance'],
    image: tropicalSolarFarmImage,
    alt: 'Tropical solar farm beside a factory',
  },
  {
    id: 'solar-pv-modules',
    title: 'Solar PV Modules',
    description:
      'Photovoltaic modules are the visible building blocks of a solar power system. We help explain their role in simple terms.',
    suitable: 'All solar power system types',
    points: ['How modules capture sunlight', 'Panel layout and orientation basics', 'Questions to ask before choosing a system'],
    image: moduleImage,
    alt: 'Symmetrical display of solar PV modules',
  },
  {
    id: 'solar-water-heater',
    title: 'Solar Water Heater',
    description:
      'A solar water heater uses rooftop sunlight to warm water through collectors and store it in an insulated tank for everyday use. We help you consider the capacity, placement and hot water needs that suit your property.',
    suitable: 'Homes and buildings with regular hot water use',
    points: ['Collector and tank placement review', 'Hot water requirement discussion', 'System options explained in plain language'],
    image: waterHeaterImage,
    alt: 'Racold solar water heater rooftop installation',
  },
  {
    id: 'stainless-steel-water-tanks',
    title: 'Stainless Steel Water Tanks',
    description:
      'Stainless steel water tanks provide durable, rust-resistant storage for everyday water needs. We help you consider capacity, placement and the grade that suits your site and water use.',
    suitable: 'Homes, apartments and commercial properties',
    points: ['Capacity and daily use review', 'Grade and placement considerations', 'Maintenance questions explained'],
    image: waterTankImage,
    alt: 'Hydro Pure rooftop stainless steel water tank',
  },
];
