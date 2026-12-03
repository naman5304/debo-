/**
 * ============================================================================
 * CENTRAL WEDDING CONFIGURATION FILE
 * ============================================================================
 * Update the wedding date & time, venue location, and background music path
 * in this single file. All components read from here automatically.
 */

// ----------------------------------------------------------------------------
// 1. WEDDING DATE & TIME (Single Source of Truth)
// ----------------------------------------------------------------------------
// Replace with the final ISO 8601 date & time (IST +05:30).
// Updating this single value automatically updates BOTH the live countdown
// timer and the date displayed on the invitation cover.
export const WEDDING_DATE_ISO = '2027-02-11T17:30:00+05:30';

const parsedWeddingDate = new Date(WEDDING_DATE_ISO);

export const weddingConfig = {
  // --------------------------------------------------------------------------
  // Couple & Family Details (Exact Wording Preserved)
  // --------------------------------------------------------------------------
  couple: {
    brideFirst: 'DEBASHRITA',
    brideDisplay: 'Debashrita',
    groomFirst: 'PRITHVIRAJ',
    groomDisplay: 'Prithviraj',
    monogram: 'D & P',
    inviteHeading: 'Shubho Bibaho',
    auspiciousMantra: 'ॐ श्री गणेशाय नमः',
    inviteIntro:
      'With the blessings of the Almighty and all our elders, we, Amit and Josodhara Kundu, invite you to the wedding ceremony of our Elder Daughter:',
    connector: 'With',
    groomParentage: '(Son of Mrs. Moushumi and Mr. Tapas Tantubay)',
    closingMessage: 'With warm regards & heartfelt anticipation,',
    footerFamilies:
      'Mr. Amit & Mrs. Josodhara Kundu • Mrs. Moushumi & Mr. Tapas Tantubay',
  },

  credit: {
    prefix: 'E-Invite by',
    handle: '@the_creativeedge.in',
    url: 'https://www.instagram.com/the_creativeedge.in/',
  },

  // --------------------------------------------------------------------------
  // Date & Time Configuration (Derived from WEDDING_DATE_ISO above)
  // --------------------------------------------------------------------------
  dateTime: {
    iso: WEDDING_DATE_ISO,
    isTemporaryDate: false, // Set to false once final wedding date is locked
    month: parsedWeddingDate.toLocaleString('en-US', { month: 'long' }),
    day: String(parsedWeddingDate.getDate()),
    weekday: parsedWeddingDate.toLocaleString('en-US', { weekday: 'short' }),
    year: String(parsedWeddingDate.getFullYear()),
    formattedFull: `${parsedWeddingDate.getDate()} ~ ${parsedWeddingDate.toLocaleString('en-US', { month: 'long' })} ~ ${parsedWeddingDate.getFullYear()}`,
    countdownHeading: 'Counting Down to Our Special Day',
  },

  // --------------------------------------------------------------------------
  // 2. WEDDING ITINERARY (All 6 Events)
  // --------------------------------------------------------------------------
  itinerary: [
    {
      id: 'gaye-holud',
      event: 'Gaye Holud',
      time: '9:00 AM – 10:00 AM',
      subtitle: 'Turmeric Ceremony & Morning Blessings',
      icon: 'haldi',
    },
    {
      id: 'breakfast',
      event: 'Breakfast',
      time: '10:30 AM – 11:30 AM',
      subtitle: 'Traditional Bengali Morning Feast',
      icon: 'breakfast',
    },
    {
      id: 'lunch',
      event: 'Lunch',
      time: '12:30 PM – 2:30 PM',
      subtitle: 'Midday Festive Bhuri-Bhoj',
      icon: 'lunch',
    },
    {
      id: 'biye',
      event: 'Biye',
      time: '5:30 PM – 9:00 PM',
      subtitle: 'Subho Drishti, Mala Badal & Saat Paak',
      icon: 'biye',
    },
    {
      id: 'refreshments',
      event: 'Refreshments',
      time: '6:30 PM onwards',
      subtitle: 'Evening Tea, Sweets & Savouries',
      icon: 'refreshments',
    },
    {
      id: 'dinner-party',
      event: 'Dinner Party',
      time: '8:00 PM onwards',
      subtitle: 'Grand Wedding Banquet & Celebrations',
      icon: 'dinner',
    },
  ],

  // --------------------------------------------------------------------------
  // 3. WEDDING LOCATION
  // --------------------------------------------------------------------------
  location: {
    isTemporary: false,
    temporaryNotice: '',
    venueName: 'Ganapati’s Riverside Pavilion',
    mapCardTitle: 'Ganpatis River Side Pavilion | Riverside pavilion',
    mapCardSubtitle: 'Biye & Saat Paak • 5:30 PM',
    addressLine1: '100, Foreshore Road, Shibpur',
    addressLine2: 'Howrah - 711102',
    cityShort: 'HOWRAH, WEST BENGAL',
    fullAddress:
      'Ganapati’s Riverside Pavilion, 100, Foreshore Road, Shibpur, Howrah - 711102',
    googleMapsUrl:
      'https://maps.google.com/?q=Ganapati%27s+Riverside+Pavilion,+100,+Foreshore+Road,+Shibpur,+Howrah+711102',
    googleMapsEmbedUrl:
      'https://maps.google.com/maps?q=100%20Foreshore%20Road%20Shibpur%20Howrah%20711102&t=&z=15&ie=UTF8&iwloc=&output=embed',
    landmarks: [
      {
        id: 'mandap',
        name: 'Riverside Chadnatola Mandap',
        detail: 'Biye & Saat Paak • 5:30 PM',
        x: 52,
        y: 44,
        primary: true,
      },
      {
        id: 'gate',
        name: 'Swagatam Foreshore Gate',
        detail: 'Boron & Guest Welcome',
        x: 22,
        y: 72,
        primary: false,
      },
      {
        id: 'banquet',
        name: 'Mahabhoj Riverside Hall',
        detail: 'Refreshments & Dinner Party',
        x: 78,
        y: 36,
        primary: false,
      },
    ],
  },

  // --------------------------------------------------------------------------
  // 4. BACKGROUND MUSIC CONFIGURATION
  // --------------------------------------------------------------------------
  // Plays the uploaded wedding track starting at 55s through the end, then
  // loops back to 55s.
  music: {
    title: 'Mangalyam × Suniyo Re',
    artist: 'Shubho Bibaho Theme',
    src: '/audio/wedding-song.m4a',
    startTimeSeconds: 55,
    durationSeconds: 0, // 0 = play until the end of the track
    loop: true,
    volume: 0.78,
  },
};
