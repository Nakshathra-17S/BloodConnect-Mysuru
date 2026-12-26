import type { Language } from '../types/blood';

export const TRANSLATIONS: Record<
  Language,
  {
    brand: string;
    nav: {
      home: string;
      findDonors: string;
      emergencyFeed: string;
      becomeDonor: string;
      awareness: string;
      requestBlood: string;
      about: string;
      contact: string;
      admin: string;
      more: string;
      sosCta: string;
    };
    hero: {
      regionTag: string;
      headline: string;
      subheadline: string;
      primaryCta: string;
      secondaryCta: string;
      voluntaryNotice: string;
    };
    sections: {
      bloodGroupsTitle: string;
      bloodGroupsDesc: string;
      mapTitle: string;
      mapDesc: string;
      impactTitle: string;
      liveSosTitle: string;
      liveSosDesc: string;
      viewAllSos: string;
      quizTitle: string;
      quizDesc: string;
    };
    stats: {
      verifiedDonors: string;
      unitsCoordinated: string;
      taluksCovered: string;
      avgResponse: string;
    };
    common: {
      voluntaryBanner: string;
      maskedPhoneNote: string;
      acceptReveal: string;
      contactRevealed: string;
      available: string;
      cooldown90: string;
      verified: string;
      pendingVerification: string;
      mysuruOnlyRule: string;
      darkMode: string;
      lightMode: string;
    };
  }
> = {
  en: {
    brand: 'BloodConnect',
    nav: {
      home: 'Home',
      findDonors: 'Find Donors',
      emergencyFeed: 'Emergency Feed',
      becomeDonor: 'Become a Donor',
      awareness: 'Awareness',
      requestBlood: 'Request Blood',
      about: 'About',
      contact: 'Contact',
      admin: 'Admin',
      more: 'More',
      sosCta: 'Emergency SOS',
    },
    hero: {
      regionTag: 'Exclusively for Mysuru District · Pincodes 570xxx–571xxx',
      headline: 'Every drop in Mysuru finds the right arm in time.',
      subheadline:
        'A voluntary blood donor network connecting patients in Mysuru hospitals directly with verified local donors across all 9 taluks. Privacy-first phone masking and zero commercial fees.',
      primaryCta: 'Search Mysuru Donors',
      secondaryCta: 'Register as Voluntary Donor',
      voluntaryNotice: '100% voluntary donation · Strictly no payment, fees, or middlemen.',
    },
    sections: {
      bloodGroupsTitle: 'Select Blood Group Compatibility',
      bloodGroupsDesc:
        'Hover or focus any group card to inspect donation compatibility and tap to filter verified donors in Mysuru.',
      mapTitle: 'Mysuru District Taluk Coverage',
      mapDesc:
        'Hover a taluk pin to inspect verified donor density and pincode coverage, or click to filter donors nearby.',
      impactTitle: 'District Readiness at a Glance',
      liveSosTitle: 'Active Emergency Requests',
      liveSosDesc:
        'Live hospital blood needs across Mysuru with real-time countdowns. Requester contact numbers remain masked until a donor accepts.',
      viewAllSos: 'Open Full Emergency Feed',
      quizTitle: 'Quick Donor Eligibility Check',
      quizDesc: 'Verify age, weight, and the mandatory 90-day donation gap in under a minute.',
    },
    stats: {
      verifiedDonors: 'Verified Mysuru Donors',
      unitsCoordinated: 'Units Coordinated Locally',
      taluksCovered: 'Mysuru Taluks Active',
      avgResponse: 'Median Match Time',
    },
    common: {
      voluntaryBanner: 'Voluntary blood donation only · Buying or selling blood is strictly prohibited by law.',
      maskedPhoneNote: 'Phone masked until donor accepts',
      acceptReveal: 'Accept & Reveal Contact',
      contactRevealed: 'Contact Unmasked',
      available: 'Available Now',
      cooldown90: '90-Day Recovery Gap',
      verified: 'Verified Donor',
      pendingVerification: 'Pending Admin Review',
      mysuruOnlyRule: 'Restricted to Mysuru District pincodes (570xxx–571xxx)',
      darkMode: 'Dark',
      lightMode: 'Light',
    },
  },
  kn: {
    brand: 'BloodConnect',
    nav: {
      home: 'ಮುಖಪುಟ',
      findDonors: 'ದಾನಿಗಳನ್ನು ಹುಡುಕಿ',
      emergencyFeed: 'ತುರ್ತು ವಿನಂತಿಗಳು',
      becomeDonor: 'ದಾನಿಯಾಗಿ',
      awareness: 'ಜಾಗೃತಿ',
      requestBlood: 'ರಕ್ತ ವಿನಂತಿ',
      about: 'ನಮ್ಮ ಬಗ್ಗೆ',
      contact: 'ಸಂಪರ್ಕಿಸಿ',
      admin: 'ನಿರ್ವಹಣೆ',
      more: 'ಇನ್ನಷ್ಟು',
      sosCta: 'ತುರ್ತು SOS',
    },
    hero: {
      regionTag: 'ಮೈಸೂರು ಜಿಲ್ಲೆಗೆ ಮಾತ್ರ · ಪಿನ್‌ಕೋಡ್ 570xxx–571xxx',
      headline: 'ಮೈಸೂರಿನಲ್ಲಿ ಪ್ರತಿಯೊಂದು ರಕ್ತದ ಹನಿಯೂ ಸಮಯಕ್ಕೆ ಸರಿಯಾಗಿ ಜೀವ ಉಳಿಸಲಿ.',
      subheadline:
        'ಮೈಸೂರು ಜಿಲ್ಲೆಯ ಎಲ್ಲಾ 9 ತಾಲ್ಲೂಕುಗಳ ಆಸ್ಪತ್ರೆಗಳಲ್ಲಿನ ರೋಗಿಗಳನ್ನು ಪರಿಶೀಲಿಸಿದ ಸ್ವಯಂಪ್ರೇರಿತ ರಕ್ತದಾನಿಗಳೊಂದಿಗೆ ನೇರವಾಗಿ ಸಂಪರ್ಕಿಸುವ ವೇದಿಕೆ. ಗೌಪ್ಯ ಫೋನ್ ಸಂಖ್ಯೆ ರಕ್ಷಣೆ.',
      primaryCta: 'ದಾನಿಗಳನ್ನು ಹುಡುಕಿ',
      secondaryCta: 'ಸ್ವಯಂಪ್ರೇರಿತ ದಾನಿಯಾಗಿ ನೋಂದಾಯಿಸಿ',
      voluntaryNotice: '100% ಸ್ವಯಂಪ್ರೇರಿತ ರಕ್ತದಾನ · ಯಾವುದೇ ಶುಲ್ಕ ಅಥವಾ ಮಧ್ಯವರ್ತಿಗಳಿಲ್ಲ.',
    },
    sections: {
      bloodGroupsTitle: 'ರಕ್ತದ ಗುಂಪು ಮತ್ತು ಹೊಂದಾಣಿಕೆ',
      bloodGroupsDesc:
        'ಹೊಂದಾಣಿಕೆ ವಿವರ ನೋಡಲು ಕಾರ್ಡ್ ಮೇಲೆ ಹೋವರ್ ಮಾಡಿ ಮತ್ತು ಮೈಸೂರು ದಾನಿಗಳನ್ನು ಹುಡುಕಲು ಕ್ಲಿಕ್ ಮಾಡಿ.',
      mapTitle: 'ಮೈಸೂರು ಜಿಲ್ಲೆಯ ತಾಲ್ಲೂಕು ವ್ಯಾಪ್ತಿ',
      mapDesc:
        'ದಾನಿಗಳ ಸಂಖ್ಯೆ ಮತ್ತು ಪಿನ್‌ಕೋಡ್ ನೋಡಲು ತಾಲ್ಲೂಕು ಪಿನ್ ಮೇಲೆ ಹೋವರ್ ಮಾಡಿ.',
      impactTitle: 'ಜಿಲ್ಲಾ ಮಟ್ಟದ ಸಿದ್ಧತೆ',
      liveSosTitle: 'ಪ್ರಸ್ತುತ ತುರ್ತು ರಕ್ತದ ವಿನಂತಿಗಳು',
      liveSosDesc:
        'ಮೈಸೂರು ಆಸ್ಪತ್ರೆಗಳಿಂದ ನೇರ ತುರ್ತು ವಿನಂತಿಗಳು. ದಾನಿ ಒಪ್ಪಿಕೊಳ್ಳುವವರೆಗೆ ಫೋನ್ ಸಂಖ್ಯೆ ಮರೆಮಾಡಲಾಗುತ್ತದೆ.',
      viewAllSos: 'ಎಲ್ಲಾ ತುರ್ತು ವಿನಂತಿ ನೋಡಿ',
      quizTitle: 'ರಕ್ತದಾನ ಅರ್ಹತಾ ಪರೀಕ್ಷೆ',
      quizDesc: 'ವಯಸ್ಸು, ತೂಕ ಮತ್ತು ಕಡ್ಡಾಯ 90 ದಿನಗಳ ಅಂತರವನ್ನು ತ್ವರಿತವಾಗಿ ಪರಿಶೀಲಿಸಿ.',
    },
    stats: {
      verifiedDonors: 'ಪರಿಶೀಲಿಸಿದ ದಾನಿಗಳು',
      unitsCoordinated: 'ಒದಗಿಸಿದ ಯೂನಿಟ್‌ಗಳು',
      taluksCovered: 'ಸಕ್ರಿಯ ತಾಲ್ಲೂಕುಗಳು',
      avgResponse: 'ಸರಾಸರಿ ಸ್ಪಂದನೆ ಸಮಯ',
    },
    common: {
      voluntaryBanner: 'ಸ್ವಯಂಪ್ರೇರಿತ ರಕ್ತದಾನ ಮಾತ್ರ · ರಕ್ತ ಮಾರಾಟ ಅಥವಾ ಹಣ ಪಾವತಿ ಕಾನೂನುಬಾಹಿರ.',
      maskedPhoneNote: 'ದಾನಿ ಒಪ್ಪುವವರೆಗೆ ಸಂಖ್ಯೆ ಗೌಪ್ಯ',
      acceptReveal: 'ಒಪ್ಪಿ & ಸಂಖ್ಯೆ ನೋಡಿ',
      contactRevealed: 'ಸಂಪರ್ಕ ಸಂಖ್ಯೆ ಲಭ್ಯ',
      available: 'ದಾನಕ್ಕೆ ಲಭ್ಯ',
      cooldown90: '90 ದಿನಗಳ ವಿಶ್ರಾಂತಿ ಅವಧಿ',
      verified: 'ಪರಿಶೀಲಿಸಿದ ದಾನಿ',
      pendingVerification: 'ಪರಿಶೀಲನೆ ಬಾಕಿ ಇದೆ',
      mysuruOnlyRule: 'ಮೈಸೂರು ಜಿಲ್ಲೆಯ ಪಿನ್‌ಕೋಡ್ (570xxx–571xxx) ಮಾತ್ರ',
      darkMode: 'ಡಾರ್ಕ್',
      lightMode: 'ಲೈಟ್',
    },
  },
};
