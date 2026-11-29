import warehouseSmall from '../assets/images/solar-powered-warehouse-800.webp';
import warehouseLarge from '../assets/images/solar-powered-warehouse-1536.webp';
import homeSmall from '../assets/images/home-800.webp';
import homeLarge from '../assets/images/home-1600.webp';
import industrialSmall from '../assets/images/industrial-800.webp';
import industrialLarge from '../assets/images/industrial-1600.webp';
import waterHeaterSmall from '../assets/images/kochi-solar-water-heater-800.webp';
import waterHeaterLarge from '../assets/images/kochi-solar-water-heater-1600.webp';
import residentialSmall from '../assets/images/residential-800.webp';
import residentialLarge from '../assets/images/residential-1600.webp';
import commercialSmall from '../assets/images/commercial-800.webp';
import commercialLarge from '../assets/images/commercial-1600.webp';
import aboutSmall from '../assets/images/about-800.webp';
import aboutLarge from '../assets/images/about-1600.webp';

export const galleryImages = [
  {
    id: 'solar-powered-warehouse',
    src: warehouseSmall,
    srcLarge: warehouseLarge,
    alt: 'Industrial warehouse powered by rooftop solar panels',
    caption: 'Warehouse solar',
    width: 800,
    largeWidth: 1536,
    height: 533,
  },
  {
    id: 'home-solar',
    src: homeSmall,
    srcLarge: homeLarge,
    alt: 'Home with rooftop solar panels',
    caption: 'Solar-powered home',
    width: 800,
    largeWidth: 1600,
    height: 534,
  },
  {
    id: 'industrial-solar',
    src: industrialSmall,
    srcLarge: industrialLarge,
    alt: 'Industrial site with solar panels',
    caption: 'Industrial solar',
    width: 800,
    largeWidth: 1600,
    height: 533,
  },
  {
    id: 'kochi-solar-water-heater',
    src: waterHeaterSmall,
    srcLarge: waterHeaterLarge,
    alt: 'Solar water heater at Wonderla Amusement Park in Kochi, Kerala, India',
    caption: 'Kochi solar water heating',
    credit: 'RanjithSiji',
    sourceUrl: 'https://commons.wikimedia.org/wiki/File:Solar_water_heater.JPG',
    licence: 'CC BY 3.0',
    licenceUrl: 'https://creativecommons.org/licenses/by/3.0/',
    width: 800,
    largeWidth: 1600,
    height: 600,
  },
  {
    id: 'residential-rooftop',
    src: residentialSmall,
    srcLarge: residentialLarge,
    alt: 'Solar panels installed on a residential roof in Srinagar, India',
    caption: 'Residential rooftop',
    width: 800,
    largeWidth: 1600,
    height: 451,
  },
  {
    id: 'commercial-solar-farm',
    src: commercialSmall,
    srcLarge: commercialLarge,
    alt: 'Rows of solar panels at a solar farm in India',
    caption: 'Commercial solar farm',
    width: 800,
    largeWidth: 1600,
    height: 450,
  },
  {
    id: 'solar-in-daily-life',
    src: aboutSmall,
    srcLarge: aboutLarge,
    alt: 'Solar panels generating energy in Dehradun, India',
    caption: 'Solar in daily life',
    width: 800,
    largeWidth: 1600,
    height: 450,
  },
];
