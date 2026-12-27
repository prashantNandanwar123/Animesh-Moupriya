export type Language = 'en' | 'hi' | 'bn';

export const LANGUAGE_OPTIONS: { code: Language; label: string; nativeLabel: string }[] = [
  { code: 'en', label: 'EN', nativeLabel: 'English' },
  { code: 'hi', label: 'हिंदी', nativeLabel: 'हिंदी' },
  { code: 'bn', label: 'বাংলা', nativeLabel: 'বাংলা' },
];

export interface LocalizedContent {
  couple: {
    groomName: string;
    brideName: string;
  };
  dates: {
    weddingDayName: string;
    weddingDateDisplay: string;
    receptionDayName: string;
    receptionDateDisplay: string;
  };
  nav: {
    story: string;
    families: string;
    events: string;
    gallery: string;
    venue: string;
    rsvp: string;
    confirmRsvp: string;
    openMenu: string;
    closeMenu: string;
  };
  music: {
    soundOn: string;
    soundOff: string;
    musicOn: string;
    musicOff: string;
    playLabel: string;
    pauseLabel: string;
  };
  intro: {
    invocation: string;
    blessingLine: string;
    tagline: string;
    subline: string;
    openButton: string;
    hint: string;
  };
  hero: {
    kicker: string;
    invitation: string;
    weddingDay: string;
    viewCelebration: string;
    scrollAria: string;
  };
  countdown: {
    saveTheDate: string;
    heading: string;
    completeTitle: string;
    completeSubtitle: string;
    receptionNote: string;
    days: string;
    hours: string;
    minutes: string;
    seconds: string;
  };
  story: {
    kicker: string;
    heading: string;
    intro: string;
    theGroom: string;
    theBride: string;
    milestones: {
      chapter: string;
      title: string;
      datePlaceholder: string;
      note: string;
    }[];
  };
  families: {
    kicker: string;
    heading: string;
    intro: string;
    groomHeading: string;
    brideHeading: string;
    groomMembers: { relation: string; name: string }[];
    brideMembers: { relation: string; name: string }[];
  };
  events: {
    kicker: string;
    heading: string;
    intro: string;
    eventPrefix: string;
    openMaps: string;
    items: Record<
      'haldi' | 'mehendi' | 'wedding' | 'reception',
      {
        title: string;
        subtitle: string;
        date: string;
        description: string;
        venues: { label: string; lines: string[] }[];
      }
    >;
  };
  gallery: {
    kicker: string;
    heading: string;
    intro: string;
    filters: Record<'All' | 'Portraits' | 'Ceremony' | 'Decor' | 'Tradition', string>;
    familyPortrait: string;
    inspiration: string;
    items: Record<string, { title: string; caption: string }>;
  };
  venue: {
    kicker: string;
    heading: string;
    intro: string;
    getDirections: string;
    copyAddress: string;
    copied: string;
    cards: Record<
      'wedding-venue' | 'reception-venue',
      { title: string; date: string; lines: string[] }
    >;
  };
  rsvp: {
    kicker: string;
    heading: string;
    intro: string;
    guestNameLabel: string;
    guestNamePlaceholder: string;
    mobileLabel: string;
    mobilePlaceholder: string;
    guestCountLabel: string;
    guestSingular: string;
    guestPlural: string;
    attendingWeddingLabel: string;
    attendingReceptionLabel: string;
    yes: string;
    no: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitButton: string;
    submitting: string;
    shareButton: string;
    whatsappShareText: string;
    errorName: string;
    errorPhone: string;
    errorCount: string;
    successMessage: (name: string) => string;
    savedNote: string;
  };
  footer: {
    closingMessage: string;
    closingSignoff: string;
    credit: string;
    navInvitation: string;
    navCelebrations: string;
    navManageRsvps: string;
    backToTop: string;
  };
  admin: {
    backToInvitation: string;
    kicker: string;
    heading: string;
    refresh: string;
    exportCsv: string;
    totalResponses: string;
    totalGuests: string;
    weddingYes: string;
    receptionYes: string;
    guestResponses: string;
    emptyState: string;
    storageHint: string;
    colName: string;
    colMobile: string;
    colGuests: string;
    colWedding: string;
    colReception: string;
    colMessage: string;
    colAction: string;
    deleteLabel: string;
    configuredEvents: string;
    configNote: string;
  };
}

export const TRANSLATIONS: Record<Language, LocalizedContent> = {
  en: {
    couple: { groomName: 'Animesh', brideName: 'Moupriya' },
    dates: {
      weddingDayName: 'Friday',
      weddingDateDisplay: '29 January 2027',
      receptionDayName: 'Sunday',
      receptionDateDisplay: '31 January 2027',
    },
    nav: {
      story: 'Story',
      families: 'Families',
      events: 'Events',
      gallery: 'Gallery',
      venue: 'Venue',
      rsvp: 'RSVP',
      confirmRsvp: 'Confirm RSVP',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    music: {
      soundOn: 'Sound On',
      soundOff: 'Sound',
      musicOn: 'Music On',
      musicOff: 'Music Off',
      playLabel: 'Play wedding music',
      pauseLabel: 'Pause wedding music',
    },
    intro: {
      invocation: '|| Shree Ganeshaya Namah ||',
      blessingLine: 'Vakratunda Mahakaya Suryakoti Samaprabha · With Divine Blessings',
      tagline: 'Two Hearts, One Beautiful Journey',
      subline: 'Together Forever',
      openButton: 'Open Wedding Invitation',
      hint: 'Tap to open the invitation with gentle music',
    },
    hero: {
      kicker: 'Shubho Bibaho · Royal Bengali Wedding',
      invitation:
        'Together with our families, we invite you to celebrate our love and the beginning of our forever.',
      weddingDay: 'Wedding Day',
      viewCelebration: 'View Celebration',
      scrollAria: 'Scroll to our story',
    },
    countdown: {
      saveTheDate: 'Save The Date',
      heading: 'Counting Every Moment Until Forever',
      completeTitle: 'The Celebration Has Begun!',
      completeSubtitle:
        'With gratitude and blessings, thank you for celebrating Animesh & Moupriya.',
      receptionNote: 'Grand Reception follows on Sunday, 31 January 2027',
      days: 'Days',
      hours: 'Hours',
      minutes: 'Minutes',
      seconds: 'Seconds',
    },
    story: {
      kicker: 'Our Journey',
      heading: 'Two Souls, One Destiny',
      intro:
        'A joyful celebration of love, family, and timeless Bengali tradition uniting Animesh & Moupriya.',
      theGroom: 'The Groom',
      theBride: 'The Bride',
      milestones: [],
    },
    families: {
      kicker: 'With Blessings & Love',
      heading: 'Meet the Families',
      intro: 'Two loving families come together to bless the union of Animesh and Moupriya.',
      groomHeading: "Groom's Family",
      brideHeading: "Bride's Family",
      groomMembers: [
        { relation: 'Father', name: 'Mukunda Ray' },
        { relation: 'Mother', name: 'Shyamali Ray' },
        { relation: 'Brother', name: 'Santonu Patra' },
        { relation: 'Sister-in-law', name: 'Suparna Patra' },
        { relation: 'Niece', name: 'Shrinika Patra' },
      ],
      brideMembers: [
        { relation: 'Father', name: 'Tapan Mandal' },
        { relation: 'Mother', name: 'Manasi Mandal' },
        { relation: 'Brother', name: 'Anup Mandal' },
        { relation: 'Sister-in-law', name: 'Pallabi Mandal' },
      ],
    },
    events: {
      kicker: 'The Wedding Itinerary',
      heading: 'Join Us in Our Celebrations',
      intro:
        'Two auspicious celebrations uniting sacred Bengali wedding rituals and an evening of warm gratitude.',
      eventPrefix: 'Event',
      openMaps: 'Open in Google Maps',
      items: {
        haldi: {
          title: 'Haldi Ceremony',
          subtitle: 'Gaye Holud · Blessings of Golden Turmeric',
          date: 'Friday, 29 January 2027',
          description:
            'A joyful morning ritual wrapped in marigold blossoms, sacred turmeric, brass urlis, and warm family laughter.',
          venues: [
            {
              label: "Bride's Haldi Venue",
              lines: ['Hakola, Mecheda,', 'Purba Medinipur,', 'West Bengal – 721648.'],
            },
            {
              label: "Groom's Haldi Venue",
              lines: ['Tarageria, Byabattarhat,', 'Purba Medinipur,', 'West Bengal – 721648.'],
            },
          ],
        },
        mehendi: {
          title: 'Mehendi Ceremony',
          subtitle: 'Henna Artistry & Melodies',
          date: 'Friday, 29 January 2027',
          description:
            'Fragrant jasmine, intricate paisley motifs, emerald drapes, and cherished celebrations beneath glowing lanterns.',
          venues: [
            {
              label: 'Venue',
              lines: ['Hakola, Mecheda,', 'Purba Medinipur,', 'West Bengal – 721648.'],
            },
          ],
        },
        wedding: {
          title: 'Wedding Ceremony',
          subtitle: 'Shubho Bibaho · The Sacred Union',
          date: 'Friday, 29 January 2027',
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
            },
          ],
        },
        reception: {
          title: 'Grand Reception',
          subtitle: 'Bou Bhaat · Evening of Gratitude',
          date: 'Sunday, 31 January 2027',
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
            },
          ],
        },
      },
    },
    gallery: {
      kicker: 'Portraits & Inspiration',
      heading: 'Moments of Love & Celebration',
      intro:
        'Family portraits of Animesh & Moupriya alongside curated Bengali wedding decor and ritual inspiration.',
      filters: {
        All: 'All',
        Portraits: 'Portraits',
        Ceremony: 'Ceremony',
        Decor: 'Decor',
        Tradition: 'Tradition',
      },
      familyPortrait: 'Family Portrait',
      inspiration: 'Inspiration',
      items: {
        'couple-together': {
          title: 'Animesh & Moupriya',
          caption: 'Actual photograph of Animesh and Moupriya together.',
        },
        'animesh-portrait': {
          title: 'Animesh — The Groom',
          caption: 'Actual portrait of Animesh shared by the family.',
        },
        'mandap-inspiration': {
          title: 'Royal Mandap Ambiance',
          caption: 'Wedding inspiration — maroon silk, brass bells, and warm earthen diyas.',
        },
        'moupriya-portrait': {
          title: 'Moupriya — The Bride',
          caption: 'Actual portrait of Moupriya shared by the family.',
        },
        'bengali-rituals': {
          title: 'Shankha, Sindoor & Lotus',
          caption: 'Ceremony inspiration — sacred Bengali wedding ritual elements on Banarasi silk.',
        },
        'alpana-inspiration': {
          title: 'Traditional Bengali Alpana',
          caption:
            'Tradition inspiration — rice-paste lotus mandala framed with diyas and brass bells.',
        },
        'haldi-inspiration': {
          title: 'Marigold Haldi Courtyard',
          caption: 'Ceremony inspiration — saffron marigolds, brass urlis, and sunlit foliage.',
        },
        'mehendi-inspiration': {
          title: 'Emerald Mehendi Lounge',
          caption:
            'Decor inspiration — deep emerald velvet, jasmine garlands, and pierced brass lanterns.',
        },
        'reception-inspiration': {
          title: 'Candlelit Reception Hall',
          caption:
            'Decor inspiration — crystal chandeliers, red roses, and champagne candlelight.',
        },
      },
    },
    venue: {
      kicker: 'Destination & Directions',
      heading: 'Venue & Location',
      intro:
        'Find your way effortlessly to both the wedding rituals and the grand reception in Purba Medinipur, West Bengal.',
      getDirections: 'Get Directions',
      copyAddress: 'Copy Address',
      copied: 'Copied',
      cards: {
        'wedding-venue': {
          title: 'Wedding Venue',
          date: 'Friday, 29 January 2027',
          lines: ['Hakola, Mecheda,', 'Purba Medinipur, West Bengal.'],
        },
        'reception-venue': {
          title: 'Reception Venue',
          date: 'Sunday, 31 January 2027',
          lines: [
            'Upsa Hotel and Restaurant,',
            'Balipota Bus Stand,',
            'Dakshin Dhalhara,',
            'West Bengal – 721648.',
          ],
        },
      },
    },
    rsvp: {
      kicker: 'Kindly Respond',
      heading: 'We Would Love to Celebrate With You',
      intro: 'Please share your attendance details below so our families may welcome you warmly.',
      guestNameLabel: 'Guest Name *',
      guestNamePlaceholder: 'Enter your full name',
      mobileLabel: 'Mobile Number *',
      mobilePlaceholder: '+91 98765 43210',
      guestCountLabel: 'Number of Guests *',
      guestSingular: 'Guest',
      guestPlural: 'Guests',
      attendingWeddingLabel: 'Attending Wedding?',
      attendingReceptionLabel: 'Attending Reception?',
      yes: 'Yes',
      no: 'No',
      messageLabel: 'Personal Message / Blessings',
      messagePlaceholder: 'Write your blessings or a note for Animesh & Moupriya...',
      submitButton: 'Confirm Attendance',
      submitting: 'Saving RSVP...',
      shareButton: 'Share This Invitation',
      whatsappShareText:
        "You're invited to celebrate the wedding of Animesh & Moupriya on 29 January 2027 and their grand reception on 31 January 2027. Join us and bless the couple!",
      errorName: 'Please enter your full name.',
      errorPhone: 'Please enter a valid mobile number (at least 8 digits).',
      errorCount: 'Please choose between 1 and 20 guests.',
      successMessage: (name) =>
        `Thank you, ${name}. Your RSVP has been saved with heartfelt gratitude.`,
      savedNote: 'Responses are saved locally on this device and can be viewed or exported in Manage RSVPs.',
    },
    footer: {
      closingMessage: 'Your presence will make our special moments even more memorable.',
      closingSignoff: 'With Love & Gratitude',
      credit: 'Made With Love For Animesh & Moupriya',
      navInvitation: 'Invitation',
      navCelebrations: 'Celebrations',
      navManageRsvps: 'Manage RSVPs',
      backToTop: 'Back to top',
    },
    admin: {
      backToInvitation: 'Back to Invitation',
      kicker: 'Wedding Administration',
      heading: 'RSVP Submissions & Details',
      refresh: 'Refresh',
      exportCsv: 'Export CSV',
      totalResponses: 'Total Responses',
      totalGuests: 'Total Guests',
      weddingYes: 'Wedding (Yes)',
      receptionYes: 'Reception (Yes)',
      guestResponses: 'Guest Responses',
      emptyState: 'No RSVP submissions have been saved in this browser yet.',
      storageHint: 'Responses are stored locally in this browser (no database setup required).',
      colName: 'Guest Name',
      colMobile: 'Mobile',
      colGuests: 'Guests',
      colWedding: 'Wedding',
      colReception: 'Reception',
      colMessage: 'Message',
      colAction: 'Action',
      deleteLabel: 'Delete',
      configuredEvents: 'Configured Wedding Events',
      configNote: 'Edit names, dates, addresses, and gallery entries centrally in src/data/weddingData.ts.',
    },
  },

  hi: {
    couple: { groomName: 'अनिमेष', brideName: 'मौप्रिया' },
    dates: {
      weddingDayName: 'शुक्रवार',
      weddingDateDisplay: '29 जनवरी 2027',
      receptionDayName: 'रविवार',
      receptionDateDisplay: '31 जनवरी 2027',
    },
    nav: {
      story: 'कहानी',
      families: 'परिवार',
      events: 'समारोह',
      gallery: 'गैलरी',
      venue: 'स्थान',
      rsvp: 'उपस्थिति',
      confirmRsvp: 'उपस्थिति दर्ज करें',
      openMenu: 'मेनू खोलें',
      closeMenu: 'मेनू बंद करें',
    },
    music: {
      soundOn: 'संगीत चालू',
      soundOff: 'संगीत',
      musicOn: 'संगीत चालू',
      musicOff: 'संगीत बंद',
      playLabel: 'विवाह संगीत चलाएँ',
      pauseLabel: 'विवाह संगीत रोकें',
    },
    intro: {
      invocation: '॥ श्री गणेशाय नमः ॥',
      blessingLine: 'वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ · श्री गणेश के आशीर्वाद सहित',
      tagline: 'दो दिल, एक खूबसूरत सफ़र',
      subline: 'सदैव साथ',
      openButton: 'निमंत्रण पत्र खोलें',
      hint: 'मधुर संगीत के साथ निमंत्रण खोलने के लिए टैप करें',
    },
    hero: {
      kicker: 'शुभ विवाह · शाही बंगाली शादी',
      invitation:
        'अपने परिवारों के साथ, हम आपको हमारे प्रेम और नए जीवन की शुरुआत के इस शुभ उत्सव में सादर आमंत्रित करते हैं।',
      weddingDay: 'शुभ विवाह दिवस',
      viewCelebration: 'समारोह देखें',
      scrollAria: 'हमारी कहानी पर जाएँ',
    },
    countdown: {
      saveTheDate: 'तारीख़ याद रखें',
      heading: 'उस शुभ पल का इंतज़ार',
      completeTitle: 'उत्सव शुरू हो चुका है!',
      completeSubtitle:
        'अनिमेष और मौप्रिया के विवाह समारोह में पधारने के लिए हृदय से धन्यवाद।',
      receptionNote: 'भव्य प्रीतिभोज (रिसेप्शन): रविवार, 31 जनवरी 2027',
      days: 'दिन',
      hours: 'घंटे',
      minutes: 'मिनट',
      seconds: 'सेकंड',
    },
    story: {
      kicker: 'हमारा सफ़र',
      heading: 'दो आत्माएँ, एक नियति',
      intro:
        'हर प्रेम कहानी अपनी अनोखी ख़ूबसूरती के साथ आगे बढ़ती है। यह अनुभाग अनिमेष और मौप्रिया की प्यारी यादों और ख़ास पलों के लिए तैयार है।',
      theGroom: 'वर',
      theBride: 'वधू',
      milestones: [
        {
          chapter: 'अध्याय १',
          title: 'पहली मुलाक़ात',
          datePlaceholder: 'तिथि जोड़ी जाएगी',
          note: 'वह ख़ास पल साझा करें जब अनिमेष और मौप्रिया की पहली मुलाक़ात हुई।',
        },
        {
          chapter: 'अध्याय २',
          title: 'साथ बढ़ता रिश्ता',
          datePlaceholder: 'याद जोड़ी जाएगी',
          note: 'उन प्यारी यादों और मुलाक़ातों को जोड़ें जिन्होंने दोनों दिलों को करीब लाया।',
        },
        {
          chapter: 'अध्याय ३',
          title: 'दो परिवारों का मिलन',
          datePlaceholder: 'तिथि जोड़ी जाएगी',
          note: 'वह शुभ दिन जब दोनों परिवारों ने स्नेह और परंपरा के साथ इस बंधन को आशीर्वाद दिया।',
        },
        {
          chapter: 'अध्याय ४',
          title: 'अनंत साथ की शुरुआत',
          datePlaceholder: '29 जनवरी 2027',
          note: 'पूर्व मेदिनीपुर, पश्चिम बंगाल में अपनों के आशीर्वाद और मांगलिक रीति-रिवाजों के साथ।',
        },
      ],
    },
    families: {
      kicker: 'स्नेह और आशीर्वाद सहित',
      heading: 'परिवारों से मिलिए',
      intro: 'अनिमेष और मौप्रिया के पावन मिलन को आशीर्वाद देने दो स्नेही परिवार एक साथ आए हैं।',
      groomHeading: 'वर पक्ष',
      brideHeading: 'वधू पक्ष',
      groomMembers: [
        { relation: 'पिता', name: 'मुकुंद राय' },
        { relation: 'माता', name: 'श्यामली राय' },
        { relation: 'भाई', name: 'शांतनु पात्रा' },
        { relation: 'भाभी', name: 'सुपर्णा पात्रा' },
        { relation: 'भतीजी', name: 'श्रीनिका पात्रा' },
      ],
      brideMembers: [
        { relation: 'पिता', name: 'तपन मंडल' },
        { relation: 'माता', name: 'मानसी मंडल' },
        { relation: 'भाई', name: 'अनूप मंडल' },
        { relation: 'भाभी', name: 'पल्लवी मंडल' },
      ],
    },
    events: {
      kicker: 'विवाह कार्यक्रम',
      heading: 'हमारे उत्सवों में पधारें',
      intro:
        'पावन विवाह संस्कारों और भव्य प्रीतिभोज की संध्या से सजे दो मंगल समारोह।',
      eventPrefix: 'समारोह',
      openMaps: 'गूगल मैप्स में देखें',
      items: {
        haldi: {
          title: 'हल्दी समारोह',
          subtitle: 'गाये हलुद · पावन हल्दी का आशीर्वाद',
          date: 'शुक्रवार, 29 जनवरी 2027',
          description:
            'गेंदे की मालाओं, पवित्र हल्दी, पीतल के बर्तनों और परिवार की खुशियों से सजी आनंदमयी सुबह।',
          venues: [
            {
              label: 'वधू पक्ष हल्दी स्थान',
              lines: ['हाकोला, मेचेदा,', 'पूर्व मेदिनीपुर,', 'पश्चिम बंगाल – 721648।'],
            },
            {
              label: 'वर पक्ष हल्दी स्थान',
              lines: ['तारागेड़िया, ब्यबत्तारहाट,', 'पूर्व मेदिनीपुर,', 'पश्चिम बंगाल – 721648।'],
            },
          ],
        },
        mehendi: {
          title: 'मेहंदी समारोह',
          subtitle: 'मेंहदी कला और संगीत',
          date: 'शुक्रवार, 29 जनवरी 2027',
          description:
            'चमेली की ख़ुशबू, सुंदर मेहंदी डिज़ाइन, हरी-सुनहरी सजावट और दीपों की रोशनी में ख़ुशियों भरा उत्सव।',
          venues: [
            {
              label: 'स्थान',
              lines: ['हाकोला, मेचेदा,', 'पूर्व मेदिनीपुर,', 'पश्चिम बंगाल – 721648।'],
            },
          ],
        },
        wedding: {
          title: 'शुभ विवाह',
          subtitle: 'शुभ विवाह · पावन बंधन',
          date: 'शुक्रवार, 29 जनवरी 2027',
          description:
            'शंखध्वनि, उलुध्वनि, कमल के फूलों और बड़ों के आशीर्वाद के साथ दो आत्माओं का पवित्र बंगाली विवाह।',
          venues: [
            {
              label: 'स्थान',
              lines: [
                'ग्राम – हाकोला',
                'डाकघर – मेचेदा',
                'जिला – पूर्व मेदिनीपुर',
                'पश्चिम बंगाल, भारत।',
              ],
            },
          ],
        },
        reception: {
          title: 'भव्य प्रीतिभोज (रिसेप्शन)',
          subtitle: 'बौ भात · आभार और उत्सव की संध्या',
          date: 'रविवार, 31 जनवरी 2027',
          description:
            'रोशनी, फूलों और आत्मीय आतिथ्य से सजी एक यादगार शाम, जहाँ दोनों परिवार नवदंपति का स्वागत करेंगे।',
          venues: [
            {
              label: 'स्थान',
              lines: [
                'उप्सा होटल एंड रेस्टोरेंट (Upsa Hotel and Restaurant),',
                'बालीपोता बस स्टैंड,',
                'दक्षिण ढलहरा,',
                'पश्चिम बंगाल – 721648।',
              ],
            },
          ],
        },
      },
    },
    gallery: {
      kicker: 'तस्वीरें और झलकियाँ',
      heading: 'प्रेम और उत्सव के पल',
      intro:
        'अनिमेष और मौप्रिया की पारिवारिक तस्वीरों के साथ बंगाली विवाह सज्जा और परंपराओं की झलकियाँ।',
      filters: {
        All: 'सभी',
        Portraits: 'चित्र',
        Ceremony: 'समारोह',
        Decor: 'सजावट',
        Tradition: 'परंपरा',
      },
      familyPortrait: 'पारिवारिक चित्र',
      inspiration: 'झलक / प्रेरणा',
      items: {
        'couple-together': {
          title: 'अनिमेष और मौप्रिया',
          caption: 'अनिमेष और मौप्रिया की साथ में वास्तविक तस्वीर।',
        },
        'animesh-portrait': {
          title: 'अनिमेष — वर',
          caption: 'परिवार द्वारा साझा की गई अनिमेष की वास्तविक तस्वीर।',
        },
        'mandap-inspiration': {
          title: 'शाही मंडप की सजावट',
          caption: 'विवाह सज्जा प्रेरणा — मैरून रेशम, पीतल की घंटियाँ और मिट्टी के दीपक।',
        },
        'moupriya-portrait': {
          title: 'मौप्रिया — वधू',
          caption: 'परिवार द्वारा साझा की गई मौप्रिया की वास्तविक तस्वीर।',
        },
        'bengali-rituals': {
          title: 'शंख, सिंदूर और कमल',
          caption: 'बंगाली विवाह संस्कारों की झलक — बनारसी रेशम पर पावन सामग्री।',
        },
        'alpana-inspiration': {
          title: 'पारंपरिक बंगाली अल्पना',
          caption: 'चावल के पेस्ट से बनी कमल अल्पना, दीप और पीतल की घंटियाँ।',
        },
        'haldi-inspiration': {
          title: 'गेंदे के फूलों की हल्दी सजावट',
          caption: 'हल्दी समारोह प्रेरणा — सुनहरे गेंदे और पीतल की उरली।',
        },
        'mehendi-inspiration': {
          title: 'पन्ना हरी मेहंदी बैठक',
          caption: 'मेहंदी सजावट प्रेरणा — गहरे हरे पर्दे, मोगरे की माला और लालटेन।',
        },
        'reception-inspiration': {
          title: 'रोशनी से सजा रिसेप्शन हॉल',
          caption: 'प्रीतिभोज सजावट प्रेरणा — झूमर, लाल गुलाब और मोमबत्ती की रोशनी।',
        },
      },
    },
    venue: {
      kicker: 'स्थान और दिशा-निर्देश',
      heading: 'विवाह और रिसेप्शन स्थल',
      intro: 'पूर्व मेदिनीपुर, पश्चिम बंगाल में दोनों समारोह स्थलों तक आसानी से पहुँचने के लिए दिशा-निर्देश।',
      getDirections: 'रास्ता देखें',
      copyAddress: 'पता कॉपी करें',
      copied: 'कॉपी हो गया',
      cards: {
        'wedding-venue': {
          title: 'विवाह स्थल',
          date: 'शुक्रवार, 29 जनवरी 2027',
          lines: ['हाकोला, मेचेदा,', 'पूर्व मेदिनीपुर, पश्चिम बंगाल।'],
        },
        'reception-venue': {
          title: 'रिसेप्शन स्थल',
          date: 'रविवार, 31 जनवरी 2027',
          lines: [
            'उप्सा होटल एंड रेस्टोरेंट (Upsa Hotel and Restaurant),',
            'बालीपोता बस स्टैंड,',
            'दक्षिण ढलहरा,',
            'पश्चिम बंगाल – 721648।',
          ],
        },
      },
    },
    rsvp: {
      kicker: 'कृपया उत्तर दें',
      heading: 'आपकी उपस्थिति हमें अत्यंत प्रिय होगी',
      intro: 'कृपया नीचे अपनी उपस्थिति का विवरण दर्ज करें ताकि हमारे परिवार आपका स्नेहपूर्वक स्वागत कर सकें।',
      guestNameLabel: 'अतिथि का नाम *',
      guestNamePlaceholder: 'अपना पूरा नाम लिखें',
      mobileLabel: 'मोबाइल नंबर *',
      mobilePlaceholder: '+91 98765 43210',
      guestCountLabel: 'अतिथियों की संख्या *',
      guestSingular: 'अतिथि',
      guestPlural: 'अतिथि',
      attendingWeddingLabel: 'विवाह में पधारेंगे?',
      attendingReceptionLabel: 'रिसेप्शन में पधारेंगे?',
      yes: 'हाँ',
      no: 'नहीं',
      messageLabel: 'शुभकामना संदेश / आशीर्वाद',
      messagePlaceholder: 'अनिमेष और मौप्रिया के लिए अपने आशीर्वाद या शुभकामनाएँ लिखें...',
      submitButton: 'उपस्थिति की पुष्टि करें',
      submitting: 'सहेजा जा रहा है...',
      shareButton: 'यह निमंत्रण साझा करें',
      whatsappShareText:
        'आप 29 जनवरी 2027 को अनिमेष और मौप्रिया के शुभ विवाह और 31 जनवरी 2027 को उनके भव्य रिसेप्शन में सादर आमंत्रित हैं। कृपया पधारें और वर-वधू को आशीर्वाद दें!',
      errorName: 'कृपया अपना पूरा नाम दर्ज करें।',
      errorPhone: 'कृपया कम से कम 8 अंकों का सही मोबाइल नंबर दर्ज करें।',
      errorCount: 'कृपया 1 से 20 अतिथियों के बीच चुनें।',
      successMessage: (name) =>
        `धन्यवाद, ${name}। आपकी उपस्थिति सादर सहेज ली गई है।`,
      savedNote: 'आपकी जानकारी इस ब्राउज़र में सहेजी जाती है और "RSVP प्रबंधन" में देखी व डाउनलोड की जा सकती है।',
    },
    footer: {
      closingMessage: 'आपकी गरिमामयी उपस्थिति हमारे इस विशेष दिन को और भी यादगार बना देगी।',
      closingSignoff: 'स्नेह और आभार सहित',
      credit: 'अनिमेष और मौप्रिया के लिए प्रेमपूर्वक निर्मित',
      navInvitation: 'निमंत्रण',
      navCelebrations: 'समारोह',
      navManageRsvps: 'RSVP प्रबंधन',
      backToTop: 'ऊपर जाएँ',
    },
    admin: {
      backToInvitation: 'निमंत्रण पर वापस जाएँ',
      kicker: 'विवाह प्रबंधन',
      heading: 'दर्ज RSVP और विवरण',
      refresh: 'रिफ्रेश',
      exportCsv: 'CSV डाउनलोड',
      totalResponses: 'कुल उत्तर',
      totalGuests: 'कुल अतिथि',
      weddingYes: 'विवाह (हाँ)',
      receptionYes: 'रिसेप्शन (हाँ)',
      guestResponses: 'अतिथि प्रतिक्रियाएँ',
      emptyState: 'अभी तक इस ब्राउज़र में कोई RSVP सहेजा नहीं गया है।',
      storageHint: 'सभी उत्तर इसी ब्राउज़र के लोकल स्टोरेज में सुरक्षित हैं।',
      colName: 'नाम',
      colMobile: 'मोबाइल',
      colGuests: 'अतिथि',
      colWedding: 'विवाह',
      colReception: 'रिसेप्शन',
      colMessage: 'संदेश',
      colAction: 'हटाएँ',
      deleteLabel: 'हटाएँ',
      configuredEvents: 'निर्धारित विवाह समारोह',
      configNote: 'सभी नाम, तिथियाँ, पते और तस्वीरें src/data/weddingData.ts में बदल सकते हैं।',
    },
  },

  bn: {
    couple: { groomName: 'অনিমেষ', brideName: 'মৌপ্রিয়া' },
    dates: {
      weddingDayName: 'শুক্রবার',
      weddingDateDisplay: '২৯ জানুয়ারি ২০২৭',
      receptionDayName: 'রবিবার',
      receptionDateDisplay: '৩১ জানুয়ারি ২০২৭',
    },
    nav: {
      story: 'গল্প',
      families: 'পরিবার',
      events: 'অনুষ্ঠান',
      gallery: 'গ্যালারি',
      venue: 'ঠিকানা',
      rsvp: 'উপস্থিতি',
      confirmRsvp: 'উপস্থিতি জানান',
      openMenu: 'মেনু খুলুন',
      closeMenu: 'মেনু বন্ধ করুন',
    },
    music: {
      soundOn: 'সঙ্গীত চালু',
      soundOff: 'সঙ্গীত',
      musicOn: 'সঙ্গীত চালু',
      musicOff: 'সঙ্গীত বন্ধ',
      playLabel: 'বিবাহের সঙ্গীত চালান',
      pauseLabel: 'বিবাহের সঙ্গীত থামান',
    },
    intro: {
      invocation: '॥ শ্রী গণেশায় নমঃ ॥',
      blessingLine: 'বক্রতুণ্ড মহাকায় সূর্যকোটি সমপ্রভ · শ্রী গণেশের আশীর্বাদসহ',
      tagline: 'দুটি হৃদয়, এক সুন্দর যাত্রা',
      subline: 'চিরকাল একসাথে',
      openButton: 'আমন্ত্রণপত্র খুলুন',
      hint: 'মধুর সুরের সাথে আমন্ত্রণপত্র খুলতে ট্যাপ করুন',
    },
    hero: {
      kicker: 'শুভ বিবাহ · রাজকীয় বাঙালি বিয়ে',
      invitation:
        'আমাদের পরিবারের পক্ষ থেকে, আমাদের ভালোবাসা ও নতুন জীবনের সূচনার এই শুভ অনুষ্ঠানে আপনাকে সাদর আমন্ত্রণ জানাচ্ছি।',
      weddingDay: 'শুভ বিবাহের দিন',
      viewCelebration: 'অনুষ্ঠান দেখুন',
      scrollAria: 'আমাদের গল্পে যান',
    },
    countdown: {
      saveTheDate: 'দিনটি মনে রাখুন',
      heading: 'সেই শুভ মুহূর্তের প্রতীক্ষায়',
      completeTitle: 'উৎসব শুরু হয়ে গেছে!',
      completeSubtitle:
        'অনিমেষ ও মৌপ্রিয়ার শুভ বিবাহে উপস্থিত থেকে আশীর্বাদ করার জন্য আন্তরিক ধন্যবাদ।',
      receptionNote: 'বৌভাত ও প্রীতিভোজ: রবিবার, ৩১ জানুয়ারি ২০২৭',
      days: 'দিন',
      hours: 'ঘণ্টা',
      minutes: 'মিনিট',
      seconds: 'সেকেন্ড',
    },
    story: {
      kicker: 'আমাদের পথচলা',
      heading: 'দুটি প্রাণ, এক নিয়তি',
      intro:
        'প্রতিটি ভালোবাসার গল্প নিজের মতো করে সুন্দর হয়ে ওঠে। এই অংশটি অনিমেষ ও মৌপ্রিয়ার প্রিয় স্মৃতি ও মাইলফলক ধরে রাখার জন্য প্রস্তুত।',
      theGroom: 'বর',
      theBride: 'কনে',
      milestones: [
        {
          chapter: 'অধ্যায় ১',
          title: 'প্রথম দেখা',
          datePlaceholder: 'তারিখ যোগ করা হবে',
          note: 'অনিমেষ ও মৌপ্রিয়ার প্রথম সাক্ষাতের সেই মধুর মুহূর্তটি এখানে যোগ করুন।',
        },
        {
          chapter: 'অধ্যায় ২',
          title: 'একসাথে এগিয়ে চলা',
          datePlaceholder: 'স্মৃতি যোগ করা হবে',
          note: 'দুটি মনকে আরও কাছে নিয়ে আসা প্রিয় স্মৃতি বা মুহূর্তগুলো এখানে লিখুন।',
        },
        {
          chapter: 'অধ্যায় ৩',
          title: 'দুই পরিবারের মিলন',
          datePlaceholder: 'তারিখ যোগ করা হবে',
          note: 'যে শুভ দিনে দুই পরিবার স্নেহ ও আশীর্বাদে এই সম্পর্ককে মেনে নিয়েছিল।',
        },
        {
          chapter: 'অধ্যায় ৪',
          title: 'চিরন্তন পথচলার শুরু',
          datePlaceholder: '২৯ জানুয়ারি ২০২৭',
          note: 'পূর্ব মেদিনীপুর, পশ্চিমবঙ্গে প্রিয়জনদের ভালোবাসা, আশীর্বাদ ও মাঙ্গলিক আচারের সাথে।',
        },
      ],
    },
    families: {
      kicker: 'স্নেহ ও আশীর্বাদসহ',
      heading: 'পরিবারের পরিচিতি',
      intro: 'অনিমেষ ও মৌপ্রিয়ার শুভ পরিণয়কে আশীর্বাদ করতে দুটি স্নেহশীল পরিবার একত্রিত হয়েছে।',
      groomHeading: 'বর পক্ষ',
      brideHeading: 'কনে পক্ষ',
      groomMembers: [
        { relation: 'পিতা', name: 'মুকুন্দ রায়' },
        { relation: 'মাতা', name: 'শ্যামলী রায়' },
        { relation: 'দাদা / ভাই', name: 'সান্তনু পাত্র' },
        { relation: 'বৌদি', name: 'সুপর্ণা পাত্র' },
        { relation: 'ভাইঝি', name: 'শ্রীনিকা পাত্র' },
      ],
      brideMembers: [
        { relation: 'পিতা', name: 'তপন মণ্ডল' },
        { relation: 'মাতা', name: 'মানসী মণ্ডল' },
        { relation: 'দাদা / ভাই', name: 'অনুপ মণ্ডল' },
        { relation: 'বৌদি', name: 'পল্লবী মণ্ডল' },
      ],
    },
    events: {
      kicker: 'বিবাহের অনুষ্ঠানসূচি',
      heading: 'আমাদের আনন্দে শামিল হোন',
      intro:
        'পবিত্র বিবাহের আচার ও প্রীতিভোজের আলোকিত সন্ধ্যা নিয়ে সাজানো দুটি শুভ অনুষ্ঠান।',
      eventPrefix: 'অনুষ্ঠান',
      openMaps: 'গুগল ম্যাপে দেখুন',
      items: {
        haldi: {
          title: 'গায়ে হলুদ',
          subtitle: 'গায়ে হলুদ · সোনার হলুদের আশীর্বাদ',
          date: 'শুক্রবার, ২৯ জানুয়ারি ২০২৭',
          description:
            'গাঁদা ফুলের সাজ, পবিত্র হলুদ, পিতলের থালা ও পরিবারের আনন্দমুখর হাসিতে ভরা সকাল।',
          venues: [
            {
              label: 'কনের গায়ে হলুদ স্থান',
              lines: ['হাকোলা, মেচেদা,', 'পূর্ব মেদিনীপুর,', 'পশ্চিমবঙ্গ – ৭২১৬৪৮।'],
            },
            {
              label: 'বরের গায়ে হলুদ স্থান',
              lines: ['তারাগেড়িয়া, ব্যবত্তারহাট,', 'পূর্ব মেদিনীপুর,', 'পশ্চিমবঙ্গ – ৭২১৬৪৮।'],
            },
          ],
        },
        mehendi: {
          title: 'মেহেন্দি অনুষ্ঠান',
          subtitle: 'মেহেন্দি শিল্প ও সুরের আসর',
          date: 'শুক্রবার, ২৯ জানুয়ারি ২০২৭',
          description:
            'সুগন্ধি জুঁই ফুল, সূক্ষ্ম মেহেন্দির নকশা, পান্না সবুজ সাজ ও আলোর ঝলকে এক মধুর আয়োজন।',
          venues: [
            {
              label: 'স্থান',
              lines: ['হাকোলা, মেচেদা,', 'পূর্ব মেদিনীপুর,', 'পশ্চিমবঙ্গ – ৭২১৬৪৮।'],
            },
          ],
        },
        wedding: {
          title: 'শুভ বিবাহ',
          subtitle: 'শুভ বিবাহ · পবিত্র মিলন',
          date: 'শুক্রবার, ২৯ জানুয়ারি ২০২৭',
          description:
            'শাঁখ, উলুধ্বনি, পদ্মফুল ও গুরুজনদের আশীর্বাদে দুটি মনের ঐতিহ্যবাহী বাঙালি শুভ বিবাহ।',
          venues: [
            {
              label: 'স্থান',
              lines: [
                'গ্রাম – হাকোলা',
                'ডাকঘর – মেচেদা',
                'জেলা – পূর্ব মেদিনীপুর',
                'পশ্চিমবঙ্গ, ভারত।',
              ],
            },
          ],
        },
        reception: {
          title: 'বৌভাত ও প্রীতিভোজ',
          subtitle: 'বৌভাত · আনন্দ ও কৃতজ্ঞতার সন্ধ্যা',
          date: 'রবিবার, ৩১ জানুয়ারি ২০২৭',
          description:
            'আলোকসজ্জা, লাল গোলাপ ও আন্তরিক আপ্যায়নে নবদম্পতিকে বরণ করে নেওয়ার এক অবিস্মরণীয় সন্ধ্যা।',
          venues: [
            {
              label: 'স্থান',
              lines: [
                'উপসা হোটেল অ্যান্ড রেস্টুরেন্ট (Upsa Hotel and Restaurant),',
                'বালিপোতা বাস স্ট্যান্ড,',
                'দক্ষিণ ঢলহরা,',
                'পশ্চিমবঙ্গ – ৭২১৬৪৮।',
              ],
            },
          ],
        },
      },
    },
    gallery: {
      kicker: 'ছবি ও অনুপ্রেরণা',
      heading: 'ভালোবাসা ও উৎসবের মুহূর্ত',
      intro:
        'অনিমেষ ও মৌপ্রিয়ার পারিবারিক ছবির পাশাপাশি বাঙালি বিয়ের সাজসজ্জা ও আচারের অনুপ্রেরণা।',
      filters: {
        All: 'সব',
        Portraits: 'ছবি',
        Ceremony: 'অনুষ্ঠান',
        Decor: 'সাজসজ্জা',
        Tradition: 'ঐতিহ্য',
      },
      familyPortrait: 'পারিবারিক ছবি',
      inspiration: 'অনুপ্রেরণা',
      items: {
        'couple-together': {
          title: 'অনিমেষ ও মৌপ্রিয়া',
          caption: 'অনিমেষ ও মৌপ্রিয়ার একসাথে তোলা আসল ছবি।',
        },
        'animesh-portrait': {
          title: 'অনিমেষ — বর',
          caption: 'পরিবারের পক্ষ থেকে দেওয়া অনিমেষের আসল ছবি।',
        },
        'mandap-inspiration': {
          title: 'রাজকীয় বিবাহ মণ্ডপ',
          caption: 'সাজসজ্জার অনুপ্রেরণা — মেরুন রেশম, পিতলের ঘণ্টা ও মাটির প্রদীপ।',
        },
        'moupriya-portrait': {
          title: 'মৌপ্রিয়া — কনে',
          caption: 'পরিবারের পক্ষ থেকে দেওয়া মৌপ্রিয়ার আসল ছবি।',
        },
        'bengali-rituals': {
          title: 'শাঁখা, সিঁদুর ও পদ্ম',
          caption: 'বাঙালি বিয়ের আচারের অনুপ্রেরণা — বেনারসি সিল্কের ওপর পবিত্র উপাচার।',
        },
        'alpana-inspiration': {
          title: 'ঐতিহ্যবাহী বাঙালি আলপনা',
          caption: 'চালের গুঁড়োর পদ্ম আলপনা, প্রদীপ ও পিতলের ঘণ্টার সাজ।',
        },
        'haldi-inspiration': {
          title: 'গাঁদা ফুলে গায়ে হলুদের প্রাঙ্গণ',
          caption: 'গায়ে হলুদের অনুপ্রেরণা — উজ্জ্বল গাঁদা ফুল ও পিতলের উরলি।',
        },
        'mehendi-inspiration': {
          title: 'সবুজ মেহেন্দি আসর',
          caption: 'মেহেন্দি সাজসজ্জার অনুপ্রেরণা — পান্না সবুজ পর্দা, জুঁই মালা ও লণ্ঠন।',
        },
        'reception-inspiration': {
          title: 'আলোকিত প্রীতিভোজ মঞ্চ',
          caption: 'বৌভাত সাজসজ্জার অনুপ্রেরণা — ঝাড়বাতি, লাল গোলাপ ও মোমবাতির আলো।',
        },
      },
    },
    venue: {
      kicker: 'ঠিকানা ও পথনির্দেশ',
      heading: 'বিবাহ ও প্রীতিভোজের স্থান',
      intro:
        'পূর্ব মেদিনীপুর, পশ্চিমবঙ্গে বিবাহ ও বৌভাত — দুটি স্থানেই সহজে পৌঁছানোর পথনির্দেশ।',
      getDirections: 'পথনির্দেশ দেখুন',
      copyAddress: 'ঠিকানা কপি করুন',
      copied: 'কপি হয়েছে',
      cards: {
        'wedding-venue': {
          title: 'বিবাহের স্থান',
          date: 'শুক্রবার, ২৯ জানুয়ারি ২০২৭',
          lines: ['হাকোলা, মেচেদা,', 'পূর্ব মেদিনীপুর, পশ্চিমবঙ্গ।'],
        },
        'reception-venue': {
          title: 'প্রীতিভোজের স্থান',
          date: 'রবিবার, ৩১ জানুয়ারি ২০২৭',
          lines: [
            'উপসা হোটেল অ্যান্ড রেস্টুরেন্ট (Upsa Hotel and Restaurant),',
            'বালিপোতা বাস স্ট্যান্ড,',
            'দক্ষিণ ঢলহরা,',
            'পশ্চিমবঙ্গ – ৭২১৬৪৮।',
          ],
        },
      },
    },
    rsvp: {
      kicker: 'অনুগ্রহ করে জানান',
      heading: 'আপনার উপস্থিতি আমাদের আনন্দ আরও বাড়িয়ে দেবে',
      intro:
        'অনুগ্রহ করে নিচে আপনার উপস্থিতির তথ্য দিন যাতে আমাদের পরিবার আপনাকে আন্তরিকভাবে স্বাগত জানাতে পারে।',
      guestNameLabel: 'অতিথির নাম *',
      guestNamePlaceholder: 'আপনার সম্পূর্ণ নাম লিখুন',
      mobileLabel: 'মোবাইল নম্বর *',
      mobilePlaceholder: '+91 98765 43210',
      guestCountLabel: 'অতিথির সংখ্যা *',
      guestSingular: 'জন অতিথি',
      guestPlural: 'জন অতিথি',
      attendingWeddingLabel: 'বিয়েতে আসছেন?',
      attendingReceptionLabel: 'বৌভাতে আসছেন?',
      yes: 'হ্যাঁ',
      no: 'না',
      messageLabel: 'শুভেচ্ছা ও আশীর্বাদ বার্তা',
      messagePlaceholder: 'অনিমেষ ও মৌপ্রিয়ার জন্য আপনার আশীর্বাদ বা শুভেচ্ছা লিখুন...',
      submitButton: 'উপস্থিতি নিশ্চিত করুন',
      submitting: 'সংরক্ষণ হচ্ছে...',
      shareButton: 'আমন্ত্রণপত্র শেয়ার করুন',
      whatsappShareText:
        '২৯ জানুয়ারি ২০২৭ তারিখে অনিমেষ ও মৌপ্রিয়ার শুভ বিবাহ এবং ৩১ জানুয়ারি ২০২৭ তারিখে তাদের বৌভাতে আপনাকে সাদর আমন্ত্রণ। অনুগ্রহ করে উপস্থিত থেকে নবদম্পতিকে আশীর্বাদ করুন!',
      errorName: 'অনুগ্রহ করে আপনার সম্পূর্ণ নাম লিখুন।',
      errorPhone: 'অনুগ্রহ করে অন্তত ৮ সংখ্যার সঠিক মোবাইল নম্বর লিখুন।',
      errorCount: 'অনুগ্রহ করে ১ থেকে ২০ জন অতিথির মধ্যে নির্বাচন করুন।',
      successMessage: (name) =>
        `ধন্যবাদ, ${name}। আপনার উপস্থিতির তথ্য সাদরে সংরক্ষিত হয়েছে।`,
      savedNote: 'আপনার তথ্য এই ব্রাউজারে সংরক্ষিত হয়েছে এবং "RSVP তালিকা" অংশে দেখা ও ডাউনলোড করা যাবে।',
    },
    footer: {
      closingMessage: 'আপনার সাদর উপস্থিতি আমাদের বিশেষ দিনটিকে আরও স্মরণীয় করে তুলবে।',
      closingSignoff: 'ভালোবাসা ও কৃতজ্ঞতাসহ',
      credit: 'অনিমেষ ও মৌপ্রিয়ার জন্য ভালোবাসায় তৈরি',
      navInvitation: 'আমন্ত্রণপত্র',
      navCelebrations: 'অনুষ্ঠান',
      navManageRsvps: 'RSVP তালিকা',
      backToTop: 'উপরে যান',
    },
    admin: {
      backToInvitation: 'আমন্ত্রণপত্রে ফিরে যান',
      kicker: 'বিবাহ ব্যবস্থাপনা',
      heading: 'RSVP তালিকা ও বিবরণ',
      refresh: 'রিফ্রেশ',
      exportCsv: 'CSV ডাউনলোড',
      totalResponses: 'মোট উত্তর',
      totalGuests: 'মোট অতিথি',
      weddingYes: 'বিয়ে (হ্যাঁ)',
      receptionYes: 'বৌভাত (হ্যাঁ)',
      guestResponses: 'অতিথিদের উত্তর',
      emptyState: 'এই ব্রাউজারে এখনও কোনো RSVP সংরক্ষিত হয়নি।',
      storageHint: 'সমস্ত উত্তর এই ব্রাউজারের লোকাল স্টোরেজে সংরক্ষিত রয়েছে।',
      colName: 'নাম',
      colMobile: 'মোবাইল',
      colGuests: 'অতিথি',
      colWedding: 'বিয়ে',
      colReception: 'বৌভাত',
      colMessage: 'বার্তা',
      colAction: 'মুছুন',
      deleteLabel: 'মুছুন',
      configuredEvents: 'নির্ধারিত বিবাহ অনুষ্ঠান',
      configNote: 'সব নাম, তারিখ, ঠিকানা ও ছবি src/data/weddingData.ts ফাইল থেকে পরিবর্তন করা যাবে।',
    },
  },
};
