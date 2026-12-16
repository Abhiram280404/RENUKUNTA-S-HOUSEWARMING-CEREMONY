/**
 * Central Invitation Configuration
 * ---------------------------------------------------------------------------
 * Edit all names, wording, dates, ceremonies, venue details, and asset paths
 * in this single file. Every component reads from `INVITATION_CONFIG`.
 */

export const INVITATION_CONFIG = {
  meta: {
    pageTitle: "Renukunta's Housewarming Ceremony — Digital Invitation",
    description:
      "A New Home. A New Beginning. A Lifetime of Memories. Cordially invited by Smt, Sri Renukunta Bhagyalaxmi - Rajesham & Family on Wednesday, 23 December 2026.",
    themeColor: "#163024",
  },

  concept: {
    tagline: "A New Home. A New Beginning. A Lifetime of Memories.",
    shortTagline: "A New Home • A New Beginning",
  },

  sacredInvocation: {
    ganesha: "|| శ్రీ గణేశాయ నమః ||",
    auspicious: "శ్రీరస్తు శుభమస్తు",
  },

  title: {
    prefix: "WELCOME TO",
    family: "RENUKUNTA'S",
    event: "HOUSEWARMING CEREMONY",
  },

  hosts: {
    label: "CORDIALLY INVITED BY",
    names: "SMT, SRI RENUKUNTA BHAGYALAXMI - RAJESHAM & FAMILY",
  },

  hero: {
    ctaLabel: "ENTER OUR HOME",
    buildingImage: "/assets/renukunta-home.jpg",
    buildingAlt:
      "Renukunta family's newly built multi-storey residence in Raja Rajeshwara Nagar, Kondapur, Hyderabad – 500084",
  },

  welcome: {
    sectionLabel: "THE INVITATION",
    englishWording:
      "With the divine blessings of the Almighty, we warmly invite you and your family to celebrate the auspicious occasion of our new home.",
    teluguWording:
      "మా నూతన గృహప్రవేశ శుభకార్యానికి మీరు కుటుంబ సమేతంగా విచ్చేసి మమ్మల్ని ఆశీర్వదించవలసిందిగా మనవి.",
  },

  ceremonies: {
    sectionLabel: "SACRED RITUALS",
    sectionTitle: "Auspicious Ceremonies",
    items: [
      {
        number: "01",
        title: "GRUHA PRAVESHAM",
        description: "Traditional housewarming ceremony.",
        icon: "kalasham",
      },
      {
        number: "02",
        title: "GANAPATHI HOMAM",
        description:
          "Seeking Lord Ganesha's blessings for an auspicious beginning.",
        icon: "homam",
      },
      {
        number: "03",
        title: "SATYANARAYANA VRATAM",
        description:
          "Divine blessings and prayers.",
        icon: "vratam",
      },
    ],
  },

  date: {
    sectionLabel: "SAVE THE AUSPICIOUS DATE",
    fullDate: "Wednesday, 23 December 2026",
    dayOfWeek: "WEDNESDAY",
    dayNumber: "23",
    month: "DECEMBER",
    year: "2026",
  },

  location: {
    sectionLabel: "VENUE & DIRECTIONS",
    sectionTitle: "FIND YOUR WAY TO OUR NEW HOME",
    addressLines: [
      "PLOT NO. 1242",
      "NEAR: BABAI HOTEL",
      "OPP: R G BATTLEDORE ACADEMY",
      "RAJA RAJESHWARA NAGAR, KONDAPUR",
      "HYDERABAD – 500084",
    ],
    coordinatesLabel: "GPS COORDINATES",
    coordinates: "17°28'05.5\"N 78°21'11.3\"E",
    googleMapsUrl:
      "https://www.google.com/maps/place/17%C2%B028'05.5%22N+78%C2%B021'11.3%22E/@17.4681685,78.3528903,21z/data=!4m4!3m3!8m2!3d17.4681944!4d78.3531389",
    directionsButtonLabel: "GET DIRECTIONS",
    qrTitle: "SCAN QR FOR LOCATION",
    qrCaption: "Scan to navigate directly to our home.",
    qrImage: "/assets/house_location_qr.png",
    qrAlt:
      "QR code for Google Maps directions to Plot No. 1242, Raja Rajeshwara Nagar, Kondapur, Hyderabad – 500084",
  },

  lunch: {
    sectionLabel: "HOSPITALITY & FEAST",
    announcement: "LUNCH FOLLOWS",
    subtitle: "Join us in sharing a traditional celebratory meal together.",
  },

  closing: {
    englishMessage: "Your presence will make our celebration even more special.",
    teluguLines: [
      "మీ రాకే మా ఇంటికి వెలుగు.",
      "మీ ఆశీస్సులే మా కుటుంబానికి బలం.",
    ],
    signOffPrefix: "With love,",
    welcomeStatement: "WE WARMLY WELCOME YOU AND YOUR FAMILY.",
  },

  music: {
    audioSrc: "/assets/background-music.mp3",
    storageKey: "renukunta_music_pref",
    iconOn: "🔊",
    iconOff: "🔇",
    titleOn: "Music On — Click to Pause",
    titleOff: "Music Off — Click to Play",
  },
};
