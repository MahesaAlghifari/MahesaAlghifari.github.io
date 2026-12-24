import type { LocalizedPair } from './translations'

export interface PhotographyGalleryItem {
  id: string
  url: string
  title: LocalizedPair
  categoryTag: LocalizedPair
  alt: string
}

export const PHOTOGRAPHY_GALLERY_ITEMS: PhotographyGalleryItem[] = [
  {
    id: 'photo-01',
    url: '/media/photography/photo-01.webp',
    title: {
      en: 'Speaker Keynote Delivery',
      id: 'Penyampaian Materi Narasumber',
    },
    categoryTag: {
      en: 'Keynote Coverage',
      id: 'Dokumentasi Keynote',
    },
    alt: 'Corporate speaker delivering presentation with wireless mic and slide clicker',
  },
  {
    id: 'photo-02',
    url: '/media/photography/photo-02.webp',
    title: {
      en: 'Participant Q&A Session',
      id: 'Sesi Tanya Jawab Peserta',
    },
    categoryTag: {
      en: 'Audience & Dialogue',
      id: 'Audiens & Dialog',
    },
    alt: 'Event attendee speaking into handheld microphone during open forum Q&A',
  },
  {
    id: 'photo-03',
    url: '/media/photography/photo-03.webp',
    title: {
      en: 'Partner Forum Stage Visual',
      id: 'Visual Panggung Forum Mitra',
    },
    categoryTag: {
      en: 'Event & Stage Documentation',
      id: 'Dokumentasi Panggung & Acara',
    },
    alt: 'Wide ballroom view showing large LED projection screen at Danantara Indonesia and Pertamina partner forum',
  },
  {
    id: 'photo-04',
    url: '/media/photography/photo-04.webp',
    title: {
      en: 'Stage Fireside Talk',
      id: 'Diskusi Panel di Panggung',
    },
    categoryTag: {
      en: 'Panel Discussion',
      id: 'Diskusi Panel',
    },
    alt: 'Two speakers seated on stage conversing in front of vibrant LED backdrop',
  },
  {
    id: 'photo-05',
    url: '/media/photography/photo-05.webp',
    title: {
      en: 'Vocational Program Opening Address',
      id: 'Sambutan Pembukaan Program Vokasi',
    },
    categoryTag: {
      en: 'Ministry Podium Speech',
      id: 'Sambutan Podium Kementerian',
    },
    alt: 'Ministry official speaking at wooden podium beside vocational program screen',
  },
  {
    id: 'photo-06',
    url: '/media/photography/photo-06.webp',
    title: {
      en: 'Ministerial Keynote Remarks',
      id: 'Arahan Utama Menteri di Podium',
    },
    categoryTag: {
      en: 'Keynote Coverage',
      id: 'Dokumentasi Keynote',
    },
    alt: 'Minister in traditional batik and peci delivering keynote remarks at ministry podium',
  },
  {
    id: 'photo-07',
    url: '/media/photography/photo-07.webp',
    title: {
      en: 'Invited Delegates & VIP Row',
      id: 'Barisan Tamu Undangan & Panelis',
    },
    categoryTag: {
      en: 'Conference Atmosphere',
      id: 'Suasana Konferensi',
    },
    alt: 'Front-row delegates and international guests seated attentively inside auditorium',
  },
  {
    id: 'photo-08',
    url: '/media/photography/photo-08.webp',
    title: {
      en: 'Regional Educator Dialogue',
      id: 'Dialog Perwakilan Pendidik Daerah',
    },
    categoryTag: {
      en: 'Audience & Dialogue',
      id: 'Audiens & Dialog',
    },
    alt: 'Participant wearing traditional attire sharing input with microphone in audience hall',
  },
  {
    id: 'photo-09',
    url: '/media/photography/photo-09.webp',
    title: {
      en: 'Education Quality Symposium Panel',
      id: 'Simposium Panel Mutu Pendidikan',
    },
    categoryTag: {
      en: 'Panel Discussion',
      id: 'Diskusi Panel',
    },
    alt: 'Five-speaker symposium panel discussion seated on stage with moderator',
  },
]
