export interface FamilyMember {
  relation: string;
  name: string;
}

export interface VenueDetail {
  label?: string;
  lines: string[];
  searchQuery: string;
}

export interface WeddingEvent {
  id: 'haldi' | 'mehendi' | 'wedding' | 'reception';
  order: string;
  title: string;
  subtitle: string;
  date: string;
  theme: 'haldi' | 'mehendi' | 'wedding' | 'reception';
  image: string;
  imageAlt: string;
  imagePosition?: string;
  venues: VenueDetail[];
  description: string;
}

export interface StoryMilestone {
  chapter: string;
  title: string;
  datePlaceholder: string;
  note: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  image: string;
  category: 'Portraits' | 'Ceremony' | 'Decor' | 'Tradition';
  isActualCouplePhoto: boolean;
  aspectClass: string;
  imagePosition?: string;
}

export function buildGoogleMapsSearchUrl(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function buildGoogleMapsEmbedUrl(query: string): string {
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&t=&z=13&ie=UTF8&iwloc=&output=embed`;
}

export const weddingData = {
  couple: {
    groomName: 'Animesh',
    brideName: 'Moupriya',
    groomPhoto: '/assets/aistudio/Aminesh_a3fff6c0.jpeg',
    bridePhoto: '/assets/aistudio/Moupriya_a51baf95.jpeg',
    couplePhoto: '/assets/aistudio/93632da3-e2f8-4017-aba8-a5ca953dd267_c4b6612f.png',
    monogram: 'A & M',
  },

  dates: {
    weddingDayName: 'Friday',
    weddingDateDisplay: '29 January 2027',
    weddingIsoTarget: '2027-01-29T00:00:00',
    receptionDayName: 'Sunday',
    receptionDateDisplay: '31 January 2027',
  },

  assets: {
    heroMandap: '/src/assets/images/hero_bengali_mandap_1798299021095.jpg',
    haldiDecor: '/src/assets/images/event_haldi_marigold_1798299022386.jpg',
    mehendiDecor: '/src/assets/images/event_mehendi_emerald_1798299020526.jpg',
    weddingRituals: '/src/assets/images/event_wedding_rituals_1798299022023.jpg',
    receptionHall: '/src/assets/images/event_reception_grand_1798299023635.jpg',
    alpanaMandala: '/src/assets/images/gallery_bengali_alpana_1798299024209.jpg',
    ganeshEmblem: '/src/assets/images/ganesh_royal_emblem_1798305002459.jpg',
  },

  messages: {
    introTagline: 'Two Hearts, One Beautiful Journey',
    introSubline: 'Together Forever',
    heroInvitation:
      'Together with our families, we invite you to celebrate our love and the beginning of our forever.',
    storyHeading: 'Two Souls, One Destiny',
    storyIntro:
      'Every love story unfolds in its own quiet grace. This timeline is ready to hold the cherished memories and milestones shared by Animesh and Moupriya.',
    eventsHeading: 'Join Us in Our Celebrations',
    countdownHeading: 'Counting Every Moment Until Forever',
    countdownComplete: 'The Celebration Has Begun!',
    galleryHeading: 'Moments of Love & Celebration',
    rsvpHeading: 'We Would Love to Celebrate With You',
    closingMessage: 'Your presence will make our special moments even more memorable.',
    closingSignoff: 'With Love & Gratitude',
    footerCredit: 'Made With Love For Animesh & Moupriya',
    whatsappShareText:
      "You're invited to celebrate the wedding of Animesh & Moupriya on 29 January 2027 and their grand reception on 31 January 2027. Join us and bless the couple!",
  },

  storyMilestones: [] as StoryMilestone[],

  families: {
    groom: {
      heading: "Groom's Family",
      name: 'Animesh',
      portrait: '/assets/aistudio/Aminesh_a3fff6c0.jpeg',
      members: [
        { relation: 'Father', name: 'Mukunda Ray' },
        { relation: 'Mother', name: 'Shyamali Ray' },
        { relation: 'Brother', name: 'Santonu Patra' },
        { relation: 'Sister-in-law', name: 'Suparna Patra' },
        { relation: 'Niece', name: 'Shrinika Patra' },
      ] as FamilyMember[],
    },
    bride: {
      heading: "Bride's Family",
      name: 'Moupriya',
      portrait: '/assets/aistudio/Moupriya_a51baf95.jpeg',
      members: [
        { relation: 'Father', name: 'Tapan Mandal' },
        { relation: 'Mother', name: 'Manasi Mandal' },
        { relation: 'Brother', name: 'Anup Mandal' },
        { relation: 'Sister-in-law', name: 'Pallabi Mandal' },
      ] as FamilyMember[],
    },
  },

  events: [
    {
      id: 'wedding',
      order: '01',
      title: 'Wedding Ceremony',
      subtitle: 'Shubho Bibaho · The Sacred Union',
      date: 'Friday, 29 January 2027',
      theme: 'wedding',
      image: '/src/assets/images/event_wedding_rituals_1798299022023.jpg',
      imageAlt: 'Traditional Bengali wedding conch shell, sindoor kouto, lotus and lamp still life',
      description:
        'The auspicious Bengali wedding uniting two souls with shankha-dhwani, uludhwani, lotus blooms, and ancestral blessings.',
      venues: [
        {
          label: 'Venue',
          lines: [
            'Village – Hakola',
            'Post – Mecheda',
            'District – Purba Medinipur',
            'West Bengal, India.',
          ],
          searchQuery: 'Hakola, Mecheda, Purba Medinipur, West Bengal, India',
        },
      ],
    },
    {
      id: 'reception',
      order: '02',
      title: 'Grand Reception',
      subtitle: 'Bou Bhaat · Evening of Gratitude',
      date: 'Sunday, 31 January 2027',
      theme: 'reception',
      image: '/src/assets/images/event_reception_grand_1798299023635.jpg',
      imageAlt: 'Royal crimson and gold chandelier wedding reception banquet inspiration',
      description:
        'An evening of candlelight, crimson florals, warm hospitality, and celebration as both families welcome the newlyweds.',
      venues: [
        {
          label: 'Venue',
          lines: [
            'Upsa Hotel and Restaurant,',
            'Balipota Bus Stand,',
            'Dakshin Dhalhara,',
            'West Bengal – 721648.',
          ],
          searchQuery:
            'Upsa Hotel and Restaurant, Balipota Bus Stand, Dakshin Dhalhara, West Bengal 721648',
        },
      ],
    },
  ] as WeddingEvent[],

  venues: [
    {
      id: 'wedding-venue',
      title: 'Wedding Venue',
      date: 'Friday, 29 January 2027',
      lines: ['Hakola, Mecheda,', 'Purba Medinipur, West Bengal.'],
      searchQuery: 'Hakola, Mecheda, Purba Medinipur, West Bengal',
    },
    {
      id: 'reception-venue',
      title: 'Reception Venue',
      date: 'Sunday, 31 January 2027',
      lines: [
        'Upsa Hotel and Restaurant,',
        'Balipota Bus Stand,',
        'Dakshin Dhalhara,',
        'West Bengal – 721648.',
      ],
      searchQuery:
        'Upsa Hotel and Restaurant, Balipota Bus Stand, Dakshin Dhalhara, West Bengal 721648',
    },
  ],

  gallery: [
    {
      id: 'couple-together',
      title: 'Animesh & Moupriya',
      caption: 'Actual photograph of Animesh and Moupriya together.',
      image: '/assets/aistudio/93632da3-e2f8-4017-aba8-a5ca953dd267_c4b6612f.png',
      category: 'Portraits',
      isActualCouplePhoto: true,
      aspectClass: 'aspect-[9/16]',
      imagePosition: 'object-center',
    },
    {
      id: 'animesh-portrait',
      title: 'Animesh — The Groom',
      caption: 'Actual portrait of Animesh shared by the family.',
      image: '/assets/aistudio/Aminesh_a3fff6c0.jpeg',
      category: 'Portraits',
      isActualCouplePhoto: true,
      aspectClass: 'aspect-[3/4]',
      imagePosition: 'object-top',
    },
    {
      id: 'mandap-inspiration',
      title: 'Royal Mandap Ambiance',
      caption: 'Wedding inspiration — maroon silk, brass bells, and warm earthen diyas.',
      image: '/src/assets/images/hero_bengali_mandap_1798299021095.jpg',
      category: 'Decor',
      isActualCouplePhoto: false,
      aspectClass: 'aspect-[16/10]',
    },
    {
      id: 'moupriya-portrait',
      title: 'Moupriya — The Bride',
      caption: 'Actual portrait of Moupriya shared by the family.',
      image: '/assets/aistudio/Moupriya_a51baf95.jpeg',
      category: 'Portraits',
      isActualCouplePhoto: true,
      aspectClass: 'aspect-[3/4]',
      imagePosition: 'object-top',
    },
    {
      id: 'bengali-rituals',
      title: 'Shankha, Sindoor & Lotus',
      caption: 'Ceremony inspiration — sacred Bengali wedding ritual elements on Banarasi silk.',
      image: '/src/assets/images/event_wedding_rituals_1798299022023.jpg',
      category: 'Tradition',
      isActualCouplePhoto: false,
      aspectClass: 'aspect-[4/3]',
    },
    {
      id: 'alpana-inspiration',
      title: 'Traditional Bengali Alpana',
      caption: 'Tradition inspiration — rice-paste lotus mandala framed with diyas and brass bells.',
      image: '/src/assets/images/gallery_bengali_alpana_1798299024209.jpg',
      category: 'Tradition',
      isActualCouplePhoto: false,
      aspectClass: 'aspect-[4/3]',
    },
    {
      id: 'haldi-inspiration',
      title: 'Marigold Haldi Courtyard',
      caption: 'Ceremony inspiration — saffron marigolds, brass urlis, and sunlit foliage.',
      image: '/src/assets/images/event_haldi_marigold_1798299022386.jpg',
      category: 'Ceremony',
      isActualCouplePhoto: false,
      aspectClass: 'aspect-[4/3]',
      imagePosition: 'object-left',
    },
    {
      id: 'mehendi-inspiration',
      title: 'Emerald Mehendi Lounge',
      caption: 'Decor inspiration — deep emerald velvet, jasmine garlands, and pierced brass lanterns.',
      image: '/src/assets/images/event_mehendi_emerald_1798299020526.jpg',
      category: 'Ceremony',
      isActualCouplePhoto: false,
      aspectClass: 'aspect-[4/3]',
    },
    {
      id: 'reception-inspiration',
      title: 'Candlelit Reception Hall',
      caption: 'Decor inspiration — crystal chandeliers, red roses, and champagne candlelight.',
      image: '/src/assets/images/event_reception_grand_1798299023635.jpg',
      category: 'Decor',
      isActualCouplePhoto: false,
      aspectClass: 'aspect-[4/3]',
    },
  ] as GalleryItem[],
};

export function buildWhatsAppShareUrl(customText?: string, customUrl?: string): string {
  const shareUrl =
    customUrl ||
    (typeof window !== 'undefined' ? window.location.origin + window.location.pathname : '');
  const baseText = customText || weddingData.messages.whatsappShareText;
  const fullMessage = shareUrl ? `${baseText}\n\n${shareUrl}` : baseText;
  return `https://wa.me/?text=${encodeURIComponent(fullMessage)}`;
}
