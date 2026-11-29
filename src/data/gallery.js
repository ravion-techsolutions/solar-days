import firstVideo from '../assets/images/WhatsApp Video 2026-11-29 at 4.47.52 PM.mp4';
import secondVideo from '../assets/images/WhatsApp Video 2026-11-29 at 4.47.52 PM (1).mp4';
import firstImage from '../assets/images/WhatsApp Image 2026-11-29 at 4.47.53 PM.jpeg';
import secondImage from '../assets/images/WhatsApp Image 2026-11-29 at 4.47.54 PM.jpeg';
import racoldHeaterOne from '../assets/images/Racold solar water heater 1.jpeg';
import racoldHeaterTwo from '../assets/images/Racold Solar Water Heater 2.webp';
import hydropureTankOne from '../assets/images/Hydropure water tank 1.webp';
import hydropureTankTwo from '../assets/images/Hydropure water tank 2.jpg';

export const galleryMedia = [
  {
    id: 'site-video-one',
    type: 'video',
    src: firstVideo,
    alt: 'Video from a solar installation site',
    caption: 'Solar site video',
    width: 848,
    height: 478,
  },
  {
    id: 'site-video-two',
    type: 'video',
    src: secondVideo,
    alt: 'Second video from a solar installation site',
    caption: 'Solar site walkthrough',
    width: 848,
    height: 478,
  },
  {
    id: 'site-photo-one',
    type: 'image',
    src: firstImage,
    alt: 'Photo from a solar installation site',
    caption: 'Solar site photo',
    width: 1200,
    height: 1600,
  },
  {
    id: 'site-photo-two',
    type: 'image',
    src: secondImage,
    alt: 'Second photo from a solar installation site',
    caption: 'Solar installation photo',
    width: 1600,
    height: 1200,
  },
  {
    id: 'racold-water-heater-one',
    type: 'image',
    src: racoldHeaterOne,
    alt: 'Racold solar water heater',
    caption: 'Racold solar water heater',
    width: 739,
    height: 415,
  },
  {
    id: 'racold-water-heater-two',
    type: 'image',
    src: racoldHeaterTwo,
    alt: 'Racold solar water heater system',
    caption: 'Racold water heater',
    width: 369,
    height: 500,
  },
  {
    id: 'hydropure-water-tank-one',
    type: 'image',
    src: hydropureTankOne,
    alt: 'Hydropure water tank',
    caption: 'Hydropure water tank',
    width: 224,
    height: 500,
    compact: true,
  },
  {
    id: 'hydropure-water-tank-two',
    type: 'image',
    src: hydropureTankTwo,
    alt: 'Hydropure water tank installation',
    caption: 'Hydropure tank installation',
    width: 1000,
    height: 630,
  },
];
