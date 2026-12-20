/**
 * Default CMS content for every editable section of the website.
 *
 * This file is shared by smg-backend, smg-admin and smgv2 and must stay identical in all three
 * repositories. The backend fills in any field missing from the database with these values, the
 * admin uses them as templates for new list items, and the website falls back to them when the API
 * is unreachable.
 */

export type CmsLocale = 'en' | 'bn';
export type CmsSectionDefaults = Record<CmsLocale, Record<string, unknown>>;

export const CMS_SECTION_KEYS = ["site", "header", "hero", "about", "programs", "impact", "photos", "activities", "contact", "footer", "volunteer_form", "founder_modal", "gallery_page", "analytics_page"] as const;
export type CmsSectionKey = (typeof CMS_SECTION_KEYS)[number];

/** Fields that are the same in every language: edited once and copied to all locales. */
export const CMS_SHARED_FIELDS: Partial<Record<CmsSectionKey, string[]>> = {"site": ["sections", "images"], "founder_modal": ["enabled", "delaySeconds"], "analytics_page": ["years", "matrixChartUrl"]};

/** Old fields that the website no longer uses; removed when content is read or saved. */
export const CMS_DEPRECATED_FIELDS: Partial<Record<CmsSectionKey, string[]>> = {
  hero: ['description', 'donateText', 'donateLink', 'stats'],
  contact: ['cta', 'volunteer', 'volunteerLink'],
  footer: ['links'],
  impact: ['testimonial'],
};

export const CMS_DEFAULTS: Record<CmsSectionKey, CmsSectionDefaults> = {
  "site": {
    "en": {
      "seoTitle": "Shomajgori Foundation | U.S. 501(c)(3) Nonprofit",
      "seoDescription": "SHOMAJGORI FOUNDATION is a U.S.-registered 501(c)(3) nonprofit. Official site shomajgori.org — education, volunteer programs, community development in Bangladesh.",
      "logoAlt": "Shomajgori Foundation",
      "sections": [
        {
          "key": "hero",
          "visible": true
        },
        {
          "key": "about",
          "visible": true
        },
        {
          "key": "programs",
          "visible": true
        },
        {
          "key": "impact",
          "visible": true
        },
        {
          "key": "photos",
          "visible": true
        },
        {
          "key": "activities",
          "visible": true
        },
        {
          "key": "contact",
          "visible": true
        }
      ],
      "images": [
        {
          "key": "logo",
          "url": "",
          "alt": "Logo",
          "sortOrder": 0
        },
        {
          "key": "favicon",
          "url": "",
          "alt": "Favicon",
          "sortOrder": 1
        }
      ]
    },
    "bn": {
      "seoTitle": "সমাজ গড়ি ফাউন্ডেশন | Shomajgori Foundation",
      "seoDescription": "SHOMAJGORI FOUNDATION (সমাজ গড়ি ফাউন্ডেশন) যুক্তরাষ্ট্রে নিবন্ধিত 501(c)(3) অলাভজনক সংস্থা — শিক্ষা, স্বেচ্ছাসেবক কার্যক্রম ও বাংলাদেশে কমিউনিটি উন্নয়ন।",
      "logoAlt": "সমাজ গড়ি ফাউন্ডেশন",
      "sections": [
        {
          "key": "hero",
          "visible": true
        },
        {
          "key": "about",
          "visible": true
        },
        {
          "key": "programs",
          "visible": true
        },
        {
          "key": "impact",
          "visible": true
        },
        {
          "key": "photos",
          "visible": true
        },
        {
          "key": "activities",
          "visible": true
        },
        {
          "key": "contact",
          "visible": true
        }
      ],
      "images": [
        {
          "key": "logo",
          "url": "",
          "alt": "Logo",
          "sortOrder": 0
        },
        {
          "key": "favicon",
          "url": "",
          "alt": "Favicon",
          "sortOrder": 1
        }
      ]
    }
  },
  "header": {
    "en": {
      "navItems": [
        {
          "label": "Home",
          "href": "/#home"
        },
        {
          "label": "About Us",
          "href": "/#about"
        },
        {
          "label": "Programs",
          "href": "/#programs"
        },
        {
          "label": "Impact",
          "href": "/#impact"
        },
        {
          "label": "Photos",
          "href": "/#photos"
        },
        {
          "label": "Gallery",
          "href": "/gallery"
        },
        {
          "label": "Analytics",
          "href": "/analytics"
        },
        {
          "label": "Contact",
          "href": "/#contact"
        }
      ],
      "volunteerButtonText": "Join as Volunteer",
      "volunteerButtonLink": "#volunteer",
      "languageToggleText": "বাংলা"
    },
    "bn": {
      "navItems": [
        {
          "label": "হোম",
          "href": "/#home"
        },
        {
          "label": "আমাদের সম্পর্কে",
          "href": "/#about"
        },
        {
          "label": "প্রোগ্রাম",
          "href": "/#programs"
        },
        {
          "label": "প্রভাব",
          "href": "/#impact"
        },
        {
          "label": "ছবি",
          "href": "/#photos"
        },
        {
          "label": "গ্যালারি",
          "href": "/gallery"
        },
        {
          "label": "বিশ্লেষণ",
          "href": "/analytics"
        },
        {
          "label": "যোগাযোগ",
          "href": "/#contact"
        }
      ],
      "volunteerButtonText": "স্বেচ্ছাসেবক হন",
      "volunteerButtonLink": "#volunteer",
      "languageToggleText": "English"
    }
  },
  "hero": {
    "en": {
      "title": "Building Smart Communities",
      "highlightWord": "Smart",
      "subtitle": "Empowering communities through education, health, social engagement, and economic empowerment",
      "ctaText": "Learn More",
      "ctaLink": "#about",
      "watchStoryText": "Watch our story",
      "statItems": [
        {
          "metric": "familiesServed",
          "label": "Families served",
          "value": ""
        },
        {
          "metric": "communityPrograms",
          "label": "Programs",
          "value": ""
        },
        {
          "metric": "livesImpacted",
          "label": "Lives impacted",
          "value": ""
        }
      ],
      "slideLabels": [
        "Education",
        "Community",
        "Engagement",
        "Economic"
      ],
      "images": [
        {
          "key": "slide-0",
          "url": "",
          "alt": "Education",
          "sortOrder": 0
        },
        {
          "key": "slide-1",
          "url": "",
          "alt": "Community",
          "sortOrder": 1
        },
        {
          "key": "slide-2",
          "url": "",
          "alt": "Engagement",
          "sortOrder": 2
        },
        {
          "key": "slide-3",
          "url": "",
          "alt": "Economic",
          "sortOrder": 3
        }
      ]
    },
    "bn": {
      "title": "স্মার্ট কমিউনিটি গড়ে তোলা",
      "highlightWord": "স্মার্ট",
      "subtitle": "শিক্ষা, স্বাস্থ্য , সামাজিক এবং আর্থিক  সম্পৃক্ততার মাধ্যমে কমিউনিটিকে শক্তিশালী করা",
      "ctaText": "আরও জানুন",
      "ctaLink": "#about",
      "watchStoryText": "আমাদের গল্প দেখুন",
      "statItems": [
        {
          "metric": "familiesServed",
          "label": "পরিবার",
          "value": ""
        },
        {
          "metric": "communityPrograms",
          "label": "কার্যক্রম",
          "value": ""
        },
        {
          "metric": "livesImpacted",
          "label": "প্রভাব",
          "value": ""
        }
      ],
      "slideLabels": [
        "শিক্ষা",
        "কমিউনিটি",
        "সম্পৃক্ততা",
        "অর্থনৈতিক"
      ],
      "images": [
        {
          "key": "slide-0",
          "url": "",
          "alt": "Education",
          "sortOrder": 0
        },
        {
          "key": "slide-1",
          "url": "",
          "alt": "Community",
          "sortOrder": 1
        },
        {
          "key": "slide-2",
          "url": "",
          "alt": "Engagement",
          "sortOrder": 2
        },
        {
          "key": "slide-3",
          "url": "",
          "alt": "Economic",
          "sortOrder": 3
        }
      ]
    }
  },
  "about": {
    "en": {
      "eyebrow": "Who we are",
      "title": "About Us",
      "statement": "SHOMAJGORI FOUNDATION — A U.S. registered 501(c)(3) Private Foundation. EIN: 92-1345869.",
      "purpose": "This website, shomajgori.org, is the official website and primary online presence of SHOMAJGORI FOUNDATION. The website is owned and operated by the organization and is used for its programs, communications, volunteer engagement, partnerships, fundraising activities, and community development initiatives.",
      "legalNameLabel": "Legal Name:",
      "legalName": "SHOMAJGORI FOUNDATION",
      "domainLabel": "Official Domain:",
      "domain": "shomajgori.org",
      "domainUrl": "https://shomajgori.org",
      "emailLabel": "Official Email:",
      "email": "info@shomajgori.org",
      "videoUrl": "https://www.youtube.com/embed/ToLHHAl9KVk?autoplay=1&rel=0&modestbranding=1",
      "videoCaption": "Our Story",
      "playVideoLabel": "Play video",
      "storyHeading": "Our Story & Impact",
      "storyIntro": "From one village to a model community: how the Building Smart Communities initiative grew in Vogdaburi, Nilphamari.",
      "storyTimeline": [
        {
          "year": "2021",
          "title": "Building Smart Communities begins",
          "text": "Beginning of the Building Smart Communities initiative.",
          "link": ""
        },
        {
          "year": "December 5, 2022",
          "title": "U.S. tax-exempt status",
          "text": "Effective date of U.S. tax-exempt status.",
          "link": ""
        },
        {
          "year": "2023",
          "title": "Community Center development",
          "text": "Development of the Vogdaburi Community Center began.",
          "link": ""
        },
        {
          "year": "February 1, 2025",
          "title": "Community Center opens",
          "text": "Official opening of the Community Center.",
          "link": "/#impact"
        },
        {
          "year": "Present",
          "title": "Active community programs",
          "text": "Active community programs in Education & Mentorship, Health & Wellness, Social & Moral Engagement, and Economic Empowerment.",
          "link": "/#programs"
        }
      ],
      "storyStatsHeading": "Impact so far",
      "storyStats": [
        {
          "metric": "familiesServed",
          "label": "Families served",
          "value": ""
        },
        {
          "metric": "livesImpacted",
          "label": "Lives impacted",
          "value": ""
        },
        {
          "metric": "tutoringEnrollment",
          "label": "Students enrolled",
          "value": ""
        },
        {
          "metric": "healthParticipants",
          "label": "Health participants",
          "value": ""
        }
      ],
      "storyPhotosHeading": "From the community",
      "storyLinks": [
        {
          "label": "Explore our programs",
          "href": "/#programs"
        },
        {
          "label": "Read impact stories",
          "href": "/#impact"
        },
        {
          "label": "See community photos",
          "href": "/gallery"
        },
        {
          "label": "View impact analytics",
          "href": "/analytics"
        }
      ],
      "images": [
        {
          "key": "video-preview",
          "url": "/about-video-preview.png",
          "alt": "Our Story — video preview",
          "sortOrder": 0
        }
      ]
    },
    "bn": {
      "eyebrow": "আমাদের পরিচয়",
      "title": "আমাদের সম্পর্কে",
      "statement": "SHOMAJGORI FOUNDATION (সমাজ গড়ি ফাউন্ডেশন) — যুক্তরাষ্ট্রে নিবন্ধিত একটি 501(c)(3) প্রাইভেট ফাউন্ডেশন। EIN: 92-1345869।",
      "purpose": "এই ওয়েবসাইট, shomajgori.org, হলো SHOMAJGORI FOUNDATION-এর অফিসিয়াল ওয়েবসাইট এবং প্রাথমিক অনলাইন উপস্থিতি। ওয়েবসাইটটি সংস্থার মালিকানাধীন ও পরিচালিত, এবং প্রোগ্রাম, যোগাযোগ, স্বেচ্ছাসেবক সম্পৃক্ততা, অংশীদারিত্ব, তহবিল সংগ্রহ কার্যক্রম ও কমিউনিটি উন্নয়ন উদ্যোগের জন্য ব্যবহৃত হয়।",
      "legalNameLabel": "আইনগত নাম:",
      "legalName": "SHOMAJGORI FOUNDATION",
      "domainLabel": "অফিসিয়াল ডোমেইন:",
      "domain": "shomajgori.org",
      "domainUrl": "https://shomajgori.org",
      "emailLabel": "অফিসিয়াল ইমেইল:",
      "email": "info@shomajgori.org",
      "videoUrl": "https://www.youtube.com/embed/DWB6Bzk9IuQ?autoplay=1&rel=0&modestbranding=1",
      "videoCaption": "",
      "playVideoLabel": "ভিডিও চালান",
      "storyHeading": "আমাদের গল্প ও প্রভাব",
      "storyIntro": "একটি গ্রাম থেকে একটি মডেল কমিউনিটি: নীলফামারীর ভোগডাবুরিতে বিল্ডিং স্মার্ট কমিউনিটিজ উদ্যোগ যেভাবে এগিয়েছে।",
      "storyTimeline": [
        {
          "year": "২০২১",
          "title": "বিল্ডিং স্মার্ট কমিউনিটিজ উদ্যোগের সূচনা",
          "text": "বিল্ডিং স্মার্ট কমিউনিটিজ উদ্যোগের যাত্রা শুরু।",
          "link": ""
        },
        {
          "year": "৫ ডিসেম্বর ২০২২",
          "title": "যুক্তরাষ্ট্রে কর-অব্যাহতি",
          "text": "যুক্তরাষ্ট্রে কর-অব্যাহতি মর্যাদা কার্যকর হওয়ার তারিখ।",
          "link": ""
        },
        {
          "year": "২০২৩",
          "title": "কমিউনিটি সেন্টার নির্মাণ",
          "text": "ভোগডাবুরি কমিউনিটি সেন্টারের নির্মাণকাজ শুরু।",
          "link": ""
        },
        {
          "year": "১ ফেব্রুয়ারি ২০২৫",
          "title": "কমিউনিটি সেন্টারের উদ্বোধন",
          "text": "কমিউনিটি সেন্টারের আনুষ্ঠানিক উদ্বোধন।",
          "link": "/#impact"
        },
        {
          "year": "বর্তমান",
          "title": "চলমান কমিউনিটি কার্যক্রম",
          "text": "শিক্ষা ও মেন্টরশিপ, স্বাস্থ্য ও সুস্থতা, সামাজিক ও নৈতিক সম্পৃক্ততা এবং অর্থনৈতিক ক্ষমতায়নে সক্রিয় কমিউনিটি কার্যক্রম।",
          "link": "/#programs"
        }
      ],
      "storyStatsHeading": "এ পর্যন্ত আমাদের প্রভাব",
      "storyStats": [
        {
          "metric": "familiesServed",
          "label": "পরিবার সেবা",
          "value": ""
        },
        {
          "metric": "livesImpacted",
          "label": "জীবন প্রভাবিত",
          "value": ""
        },
        {
          "metric": "tutoringEnrollment",
          "label": "শিক্ষার্থী তালিকাভুক্তি",
          "value": ""
        },
        {
          "metric": "healthParticipants",
          "label": "স্বাস্থ্য সুবিধাপ্রাপ্ত",
          "value": ""
        }
      ],
      "storyPhotosHeading": "কমিউনিটির ছবি",
      "storyLinks": [
        {
          "label": "আমাদের প্রোগ্রাম দেখুন",
          "href": "/#programs"
        },
        {
          "label": "প্রভাবের গল্প পড়ুন",
          "href": "/#impact"
        },
        {
          "label": "কমিউনিটির ছবি দেখুন",
          "href": "/gallery"
        },
        {
          "label": "প্রভাবের পরিসংখ্যান দেখুন",
          "href": "/analytics"
        }
      ],
      "images": [
        {
          "key": "video-preview",
          "url": "/about-video-preview.png",
          "alt": "আমাদের গল্প — ভিডিও প্রিভিউ",
          "sortOrder": 0
        }
      ]
    }
  },
  "programs": {
    "en": {
      "eyebrow": "What we do",
      "title": "Our Programs",
      "subtitle": "Comprehensive initiatives designed to build smart, sustainable communities",
      "tagline": "Four pillars of community transformation",
      "learnMoreText": "Learn more",
      "learnMoreLink": "#contact",
      "previousLabel": "Previous programs",
      "nextLabel": "Next programs",
      "slideLabel": "Slide",
      "programs": [
        {
          "key": "education",
          "icon": "education",
          "title": "Education & Digital Literacy",
          "description": "Empowering communities with knowledge and digital skills for the modern world. We provide comprehensive educational programs that bridge the digital divide and prepare communities for the future.",
          "features": [
            "Digital literacy training programs for all ages",
            "Computer and internet access in community centers",
            "Educational workshops and seminars on technology"
          ]
        },
        {
          "key": "health",
          "icon": "health",
          "title": "Health & Wellness",
          "description": "Promoting physical and mental well-being through comprehensive health programs. We focus on preventive care, health education, and accessible healthcare services.",
          "features": [
            "Health awareness campaigns and workshops",
            "Mental health support and counseling services",
            "Nutrition and wellness programs"
          ]
        },
        {
          "key": "social",
          "icon": "social",
          "title": "Social Engagement",
          "description": "Building strong community bonds through social activities and civic participation. We create spaces for community members to connect, collaborate, and celebrate together.",
          "features": [
            "Community events and cultural festivals",
            "Civic engagement and leadership programs",
            "Social support networks and peer groups"
          ]
        },
        {
          "key": "economic",
          "icon": "economic",
          "title": "Economic Opportunity",
          "description": "Creating pathways to economic empowerment and sustainable livelihoods. We support community members in developing skills, starting businesses, and accessing economic opportunities.",
          "features": [
            "Entrepreneurship training and business development",
            "Microfinance and small business support",
            "Job placement assistance and career counseling"
          ]
        }
      ],
      "images": [
        {
          "key": "education",
          "url": "",
          "alt": "",
          "sortOrder": 0
        },
        {
          "key": "health",
          "url": "",
          "alt": "",
          "sortOrder": 1
        },
        {
          "key": "social",
          "url": "",
          "alt": "",
          "sortOrder": 2
        },
        {
          "key": "economic",
          "url": "",
          "alt": "",
          "sortOrder": 3
        }
      ]
    },
    "bn": {
      "eyebrow": "আমরা যা করি",
      "title": "আমাদের প্রোগ্রাম",
      "subtitle": "স্মার্ট, টেকসই কমিউনিটি গড়ে তোলার জন্য পরিকল্পিত ব্যাপক উদ্যোগ",
      "tagline": "কমিউনিটি রূপান্তরের চারটি স্তম্ভ",
      "learnMoreText": "আরও জানুন",
      "learnMoreLink": "#contact",
      "previousLabel": "আগের প্রোগ্রাম",
      "nextLabel": "পরের প্রোগ্রাম",
      "slideLabel": "স্লাইড",
      "programs": [
        {
          "key": "education",
          "icon": "education",
          "title": "শিক্ষা ও ডিজিটাল সাক্ষরতা",
          "description": "আধুনিক বিশ্বের জন্য জ্ঞান এবং ডিজিটাল দক্ষতা দিয়ে কমিউনিটিকে ক্ষমতায়িত করা। আমরা ব্যাপক শিক্ষামূলক প্রোগ্রাম প্রদান করি যা ডিজিটাল বিভাজন দূর করে এবং কমিউনিটিকে ভবিষ্যতের জন্য প্রস্তুত করে।",
          "features": [
            "সব বয়সের জন্য ডিজিটাল সাক্ষরতা প্রশিক্ষণ প্রোগ্রাম",
            "কমিউনিটি সেন্টারে কম্পিউটার ও ইন্টারনেট সুবিধা",
            "প্রযুক্তি সম্পর্কে শিক্ষামূলক কর্মশালা এবং সেমিনার"
          ]
        },
        {
          "key": "health",
          "icon": "health",
          "title": "স্বাস্থ্য ও সুস্থতা",
          "description": "ব্যাপক স্বাস্থ্য প্রোগ্রামের মাধ্যমে শারীরিক এবং মানসিক সুস্থতা প্রচার। আমরা প্রতিরোধমূলক যত্ন, স্বাস্থ্য শিক্ষা এবং সহজলভ্য স্বাস্থ্যসেবার উপর ফোকাস করি।",
          "features": [
            "স্বাস্থ্য সচেতনতা প্রচার এবং কর্মশালা",
            "মানসিক স্বাস্থ্য সহায়তা এবং কাউন্সেলিং সেবা",
            "পুষ্টি এবং সুস্থতা প্রোগ্রাম"
          ]
        },
        {
          "key": "social",
          "icon": "social",
          "title": "সামাজিক সম্পৃক্ততা",
          "description": "সামাজিক কার্যক্রম এবং নাগরিক অংশগ্রহণের মাধ্যমে শক্তিশালী কমিউনিটি বন্ধন গড়ে তোলা। আমরা কমিউনিটি সদস্যদের একসাথে সংযুক্ত, সহযোগিতা এবং উদযাপনের জন্য স্থান তৈরি করি।",
          "features": [
            "কমিউনিটি ইভেন্ট এবং সাংস্কৃতিক উৎসব",
            "নাগরিক সম্পৃক্ততা ও নেতৃত্ব উন্নয়ন কর্মসূচি",
            "সামাজিক সহায়তা নেটওয়ার্ক ও সহকর্মী গোষ্ঠী"
          ]
        },
        {
          "key": "economic",
          "icon": "economic",
          "title": "অর্থনৈতিক সুযোগ",
          "description": "অর্থনৈতিক ক্ষমতায়ন এবং টেকসই জীবিকার পথ সৃষ্টি। আমরা কমিউনিটি সদস্যদের দক্ষতা বিকাশ, ব্যবসা শুরু এবং অর্থনৈতিক সুযোগ অ্যাক্সেসে সহায়তা করি।",
          "features": [
            "উদ্যোগ প্রশিক্ষণ এবং ব্যবসা উন্নয়ন",
            "ক্ষুদ্রঋণ ও ছোট ব্যবসার সহায়তা",
            "কর্মসংস্থান সহযোগিতা ও ক্যারিয়ার পরামর্শ"
          ]
        }
      ],
      "images": [
        {
          "key": "education",
          "url": "",
          "alt": "",
          "sortOrder": 0
        },
        {
          "key": "health",
          "url": "",
          "alt": "",
          "sortOrder": 1
        },
        {
          "key": "social",
          "url": "",
          "alt": "",
          "sortOrder": 2
        },
        {
          "key": "economic",
          "url": "",
          "alt": "",
          "sortOrder": 3
        }
      ]
    }
  },
  "impact": {
    "en": {
      "eyebrow": "Impact",
      "title": "Impact Stories",
      "subtitle": "Real stories of transformation and community empowerment",
      "storyTitle": "Vogdaburi Community Center",
      "storyDescription": "A beacon of hope and transformation in the heart of our community",
      "storyBody": "The Vogdaburi Community Center stands as a testament to what's possible when a community comes together. Through our comprehensive programs, we've created a space where families can access education, healthcare, and social support all under one roof.",
      "achievementsHeading": "Key achievements",
      "achievements": [
        "Established a fully functional community center",
        "Provided digital literacy training to 200+ residents",
        "Created a safe space for children and families",
        "Facilitated community-led initiatives and programs"
      ],
      "testimonials": [
        {
          "quote": "This center has transformed our village. Our children have access to education and our community has a place to gather and grow together.",
          "author": "Community Member, Vogdaburi",
          "role": "Community voice"
        },
        {
          "quote": "Through Shomajgori Foundation, our community has truly transformed. Now our children are getting quality education and we are all working together.",
          "author": "Vogdaburi Community Member",
          "role": "Success story"
        },
        {
          "quote": "The programs here gave our youth confidence and new skills. We see hope in every family that walks through these doors.",
          "author": "Local Program Volunteer",
          "role": "Community partner"
        }
      ],
      "images": [
        {
          "key": "featured-story",
          "url": "",
          "sortOrder": 0
        }
      ],
      "metrics": [
        {
          "metric": "familiesServed",
          "label": "Families Served",
          "value": ""
        },
        {
          "metric": "tutoringEnrollment",
          "label": "Students Enrolled",
          "value": ""
        },
        {
          "metric": "livesImpacted",
          "label": "Lives Impacted",
          "value": ""
        },
        {
          "metric": "healthParticipants",
          "label": "Health Participants",
          "value": ""
        }
      ]
    },
    "bn": {
      "eyebrow": "প্রভাব",
      "title": "প্রভাবের গল্প",
      "subtitle": "রূপান্তর এবং কমিউনিটি ক্ষমতায়নের বাস্তব গল্প",
      "storyTitle": "ভগদাবুরি কমিউনিটি সেন্টার",
      "storyDescription": "আমাদের কমিউনিটির হৃদয়ে আশা এবং রূপান্তরের আলোকবর্তিকা",
      "storyBody": "ভগদাবুরি কমিউনিটি সেন্টার একটি প্রমাণ যে যখন একটি কমিউনিটি একসাথে আসে তখন কী সম্ভব। আমাদের ব্যাপক প্রোগ্রামের মাধ্যমে, আমরা এমন একটি স্থান তৈরি করেছি যেখানে পরিবারগুলি একটি ছাদের নিচে শিক্ষা, স্বাস্থ্যসেবা এবং সামাজিক সহায়তা পেতে পারে।",
      "achievementsHeading": "প্রধান অর্জন",
      "achievements": [
        "একটি সম্পূর্ণ কার্যকর কমিউনিটি সেন্টার প্রতিষ্ঠা",
        "২০০+ বাসিন্দাকে ডিজিটাল সাক্ষরতা প্রশিক্ষণ প্রদান",
        "শিশু এবং পরিবারের জন্য একটি নিরাপদ স্থান তৈরি",
        "কমিউনিটি-নেতৃত্বাধীন উদ্যোগ এবং প্রোগ্রাম সহায়তা"
      ],
      "testimonials": [
        {
          "quote": "এই সেন্টার আমাদের গ্রামকে রূপান্তরিত করেছে।",
          "author": "কমিউনিটি সদস্য, ভোগদাবুরি",
          "role": "সফলতার গল্প"
        },
        {
          "quote": "সমাজ গড়ি ফাউন্ডেশনের মাধ্যমে আমাদের কমিউনিটি সত্যিই পরিবর্তিত হয়েছে। এখন আমাদের সন্তানরা ভালো শিক্ষা পাচ্ছে এবং আমরা সবাই একসাথে কাজ করছি।",
          "author": "ভগদাবুরি কমিউনিটি সদস্য",
          "role": "কমিউনিটির কণ্ঠ"
        },
        {
          "quote": "এখানের কার্যক্রম আমাদের যুব সমাজকে আত্মবিশ্বাসী করেছে। প্রতিটি পরিবারে আশার আলো দেখছি।",
          "author": "স্থানীয় স্বেচ্ছাসেবক",
          "role": "সমর্থক"
        }
      ],
      "images": [
        {
          "key": "featured-story",
          "url": "",
          "sortOrder": 0
        }
      ],
      "metrics": [
        {
          "metric": "familiesServed",
          "label": "পরিবার সেবা",
          "value": ""
        },
        {
          "metric": "tutoringEnrollment",
          "label": "শিক্ষার্থী তালিকাভুক্তি",
          "value": ""
        },
        {
          "metric": "livesImpacted",
          "label": "জীবন প্রভাবিত",
          "value": ""
        },
        {
          "metric": "healthParticipants",
          "label": "স্বাস্থ্য সুবিধাপ্রাপ্ত",
          "value": ""
        }
      ]
    }
  },
  "photos": {
    "en": {
      "eyebrow": "In the field",
      "title": "Our Programs in Pictures",
      "subtitle": "Glimpses of our community development programs in Vogdaburi",
      "viewGalleryText": "View Full Gallery",
      "viewGalleryLink": "/gallery",
      "items": [
        {
          "title": "Education Program",
          "category": "Education"
        },
        {
          "title": "Economic Empowerment",
          "category": "Social"
        },
        {
          "title": "Social Activities",
          "category": "Social"
        },
        {
          "title": "Skills Development",
          "category": "Economic"
        }
      ],
      "images": [
        {
          "key": "photo-0",
          "url": "",
          "alt": "Education Program",
          "sortOrder": 0
        },
        {
          "key": "photo-1",
          "url": "",
          "alt": "Economic Empowerment",
          "sortOrder": 1
        },
        {
          "key": "photo-2",
          "url": "",
          "alt": "Social Activities",
          "sortOrder": 2
        },
        {
          "key": "photo-3",
          "url": "",
          "alt": "Skills Development",
          "sortOrder": 3
        }
      ]
    },
    "bn": {
      "eyebrow": "গ্যালারি",
      "title": "আমাদের কার্যক্রমের ছবি",
      "subtitle": "ভোগডাবুরিতে আমাদের কমিউনিটি উন্নয়ন কার্যক্রমের কিছু মুহূর্ত",
      "viewGalleryText": "সম্পূর্ণ গ্যালারি দেখুন",
      "viewGalleryLink": "/gallery",
      "items": [
        {
          "title": "শিক্ষা কার্যক্রম",
          "category": "শিক্ষা"
        },
        {
          "title": "অর্থনৈতিক ক্ষমতায়ন",
          "category": "সামাজিক"
        },
        {
          "title": "সামাজিক কার্যক্রম",
          "category": "সামাজিক"
        },
        {
          "title": "দক্ষতা উন্নয়ন",
          "category": "অর্থনৈতিক"
        }
      ],
      "images": [
        {
          "key": "photo-0",
          "url": "",
          "alt": "শিক্ষা কার্যক্রম",
          "sortOrder": 0
        },
        {
          "key": "photo-1",
          "url": "",
          "alt": "অর্থনৈতিক ক্ষমতায়ন",
          "sortOrder": 1
        },
        {
          "key": "photo-2",
          "url": "",
          "alt": "সামাজিক কার্যক্রম",
          "sortOrder": 2
        },
        {
          "key": "photo-3",
          "url": "",
          "alt": "দক্ষতা উন্নয়ন",
          "sortOrder": 3
        }
      ]
    }
  },
  "activities": {
    "en": {
      "eyebrow": "Running now",
      "title": "Ongoing Activities",
      "subtitle": "Community development programs currently running in Vogdaburi",
      "activeProgramsLabel": "active programs",
      "participantsLabel": "participants",
      "ctaText": "Contact Us",
      "ctaLink": "#contact",
      "activities": [
        {
          "title": "Preschool Education Program",
          "description": "73 children receive quality early education daily",
          "schedule": "Sunday - Wednesday, 8:00 AM - 10:00 AM",
          "location": "Vogdaburi Community Center",
          "participants": 73,
          "category": "Education",
          "color": "primary"
        },
        {
          "title": "Tutoring Program",
          "description": "Specialized academic support for student improvement",
          "schedule": "Saturday - Wednesday, 4:00 PM - 6:00 PM",
          "location": "Vogdaburi Community Center",
          "participants": 57,
          "category": "Education",
          "color": "primary"
        },
        {
          "title": "Digital Literacy Training",
          "description": "Computer and internet skills training for youth",
          "schedule": "Saturday - Thursday, 10:00 AM - 5:00 PM",
          "location": "Computer Lab, Vogdaburi",
          "participants": 25,
          "category": "Digital",
          "color": "teal"
        },
        {
          "title": "Community Health Camp",
          "description": "Monthly health checkups and awareness programs",
          "schedule": "Every 2nd, 3rd, and 4th Sunday of each month, 9:00 AM – 12:30 PM",
          "location": "Vogdaburi Community Center",
          "participants": 150,
          "category": "Health",
          "color": "orange"
        }
      ],
      "images": [
        {
          "key": "activity-0",
          "url": "",
          "alt": "",
          "sortOrder": 0
        },
        {
          "key": "activity-1",
          "url": "",
          "alt": "",
          "sortOrder": 1
        },
        {
          "key": "activity-2",
          "url": "",
          "alt": "",
          "sortOrder": 2
        },
        {
          "key": "activity-3",
          "url": "",
          "alt": "",
          "sortOrder": 3
        }
      ]
    },
    "bn": {
      "eyebrow": "এখন চলছে",
      "title": "চলমান কার্যক্রম",
      "subtitle": "ভোগডাবুরিতে বর্তমানে চলমান কমিউনিটি উন্নয়ন কার্যক্রম",
      "activeProgramsLabel": "টি কার্যক্রম",
      "participantsLabel": "জন অংশগ্রহণকারী",
      "ctaText": "যোগাযোগ করুন",
      "ctaLink": "#contact",
      "activities": [
        {
          "title": "প্রিস্কুল শিক্ষা কার্যক্রম",
          "description": "প্রতিদিন ৭৩ জন শিশুকে মানসম্মত প্রাথমিক শিক্ষা প্রদান করা হচ্ছে",
          "schedule": "রবিবার - বৃহঃস্পতিবার, সকাল ৮টা - সকাল ১০টা",
          "location": "ভোগডাবুরি কমিউনিটি সেন্টার",
          "participants": 73,
          "category": "শিক্ষা",
          "color": "primary"
        },
        {
          "title": "টিউটরিং প্রোগ্রাম",
          "description": "শিক্ষার্থীদের একাডেমিক উন্নতির জন্য বিশেষ সহায়তা প্রদান",
          "schedule": "শনিবার - বৃহঃস্পতিবার, বিকাল ৪টা - সন্ধ্যা ৬টা",
          "location": "ভোগডাবুরি কমিউনিটি সেন্টার",
          "participants": 57,
          "category": "শিক্ষা",
          "color": "primary"
        },
        {
          "title": "ডিজিটাল সাক্ষরতা প্রশিক্ষণ",
          "description": "যুবকদের জন্য কম্পিউটার এবং ইন্টারনেট ব্যবহার প্রশিক্ষণ",
          "schedule": "শনি - বৃহস্পতিবার, সকাল ১০টা - বিকাল ৫টা",
          "location": "কম্পিউটার ল্যাব, ভোগডাবুরি",
          "participants": 25,
          "category": "ডিজিটাল",
          "color": "teal"
        },
        {
          "title": "কমিউনিটি স্বাস্থ্য ক্যাম্প",
          "description": "মাসিক স্বাস্থ্য পরীক্ষা এবং সচেতনতা কার্যক্রম",
          "schedule": "প্রতিমাসের ২য়, ৩য় ও ৪র্থ সপ্তাহের প্রতি রবিবার, সকাল ৯টা – দুপুর ১২:৩০",
          "location": "ভোগডাবুরি কমিউনিটি সেন্টার",
          "participants": 150,
          "category": "স্বাস্থ্য",
          "color": "orange"
        }
      ],
      "images": [
        {
          "key": "activity-0",
          "url": "",
          "alt": "",
          "sortOrder": 0
        },
        {
          "key": "activity-1",
          "url": "",
          "alt": "",
          "sortOrder": 1
        },
        {
          "key": "activity-2",
          "url": "",
          "alt": "",
          "sortOrder": 2
        },
        {
          "key": "activity-3",
          "url": "",
          "alt": "",
          "sortOrder": 3
        }
      ]
    }
  },
  "contact": {
    "en": {
      "eyebrow": "Contact",
      "title": "Get in Touch",
      "subtitle": "Join us in building smart communities",
      "nonprofitNote": "SHOMAJGORI FOUNDATION — A U.S. registered 501(c)(3) Private Foundation. EIN: 92-1345869.",
      "infoHeading": "Contact Information",
      "usOfficeTitle": "U.S. Registered Office",
      "usOfficeAddress": "23707 Lively Ferry Lane\nRichmond, Texas 77469, USA",
      "bangladeshAddressLabel": "Bangladesh Program Address",
      "address": "Vogdaburi Community Center, BOP Bazar, Chilahati, Nilphamari, Bangladesh",
      "emailLabel": "Email",
      "email": "info@shomajgori.org",
      "bangladeshPhoneLabel": "Bangladesh Program Phone",
      "phone": "+880-1759213198",
      "formHeading": "Get in Touch",
      "nameLabel": "Name",
      "namePlaceholder": "Your name",
      "emailFieldLabel": "Email",
      "emailPlaceholder": "Your email",
      "subjectLabel": "Subject",
      "subjectPlaceholder": "Enter subject",
      "messageLabel": "Message",
      "messagePlaceholder": "Enter your message",
      "submitText": "Send Message",
      "submittingText": "Sending...",
      "formSuccess": "Your message has been sent successfully. We will get back to you soon.",
      "formError": "Something went wrong sending your message. Please try again or email us directly."
    },
    "bn": {
      "eyebrow": "যোগাযোগ",
      "title": "যোগাযোগ করুন",
      "subtitle": "স্মার্ট কমিউনিটি গড়ে তুলতে আমাদের সাথে যোগ দিন",
      "nonprofitNote": "SHOMAJGORI FOUNDATION — যুক্তরাষ্ট্রে নিবন্ধিত একটি 501(c)(3) প্রাইভেট ফাউন্ডেশন। EIN: 92-1345869।",
      "infoHeading": "যোগাযোগের তথ্য",
      "usOfficeTitle": "যুক্তরাষ্ট্রের নিবন্ধিত অফিস",
      "usOfficeAddress": "23707 Lively Ferry Lane\nRichmond, Texas 77469, USA",
      "bangladeshAddressLabel": "বাংলাদেশ প্রোগ্রাম ঠিকানা",
      "address": "ভোগডাবুরী কমিউনিটি সেন্টার, বিওপি বাজার , চিলাহাটি ",
      "emailLabel": "ইমেইল",
      "email": "info@shomajgori.org",
      "bangladeshPhoneLabel": "বাংলাদেশ প্রোগ্রাম ফোন",
      "phone": "+৮৮০-১৭৫৯২১৩১৯৮",
      "formHeading": "আমাদের সাথে যোগাযোগ করুন",
      "nameLabel": "নাম",
      "namePlaceholder": "আপনার নাম",
      "emailFieldLabel": "ইমেইল",
      "emailPlaceholder": "আপনার ইমেইল",
      "subjectLabel": "বিষয়",
      "subjectPlaceholder": "বিষয় লিখুন",
      "messageLabel": "বার্তা",
      "messagePlaceholder": "আপনার বার্তা লিখুন",
      "submitText": "বার্তা পাঠান",
      "submittingText": "পাঠানো হচ্ছে...",
      "formSuccess": "আপনার বার্তা সফলভাবে পাঠানো হয়েছে। আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব।",
      "formError": "বার্তা পাঠাতে সমস্যা হয়েছে। আবার চেষ্টা করুন বা সরাসরি ইমেইল করুন।"
    }
  },
  "footer": {
    "en": {
      "name": "Shomajgori Foundation",
      "description": "Empowering communities through education, health, social engagement, and economic empowerment",
      "legalName": "SHOMAJGORI FOUNDATION — A U.S. registered 501(c)(3) Private Foundation. EIN: 92-1345869.",
      "ctaTitle": "Join Our Community",
      "ctaText": "Be part of your community's development and bring positive change.",
      "ctaButtonText": "Become a Volunteer",
      "ctaButtonLink": "#volunteer",
      "menuHeading": "Menu",
      "menuLinks": [
        {
          "label": "About Us",
          "href": "/#about"
        },
        {
          "label": "Programs",
          "href": "/#programs"
        },
        {
          "label": "Impact",
          "href": "/#impact"
        },
        {
          "label": "Gallery",
          "href": "/gallery"
        }
      ],
      "connectHeading": "Connect",
      "connectLinks": [
        {
          "label": "Contact",
          "href": "/#contact"
        },
        {
          "label": "Ongoing Activities",
          "href": "/#activities"
        },
        {
          "label": "Become a Volunteer",
          "href": "#volunteer"
        }
      ],
      "contactHeading": "Contact",
      "copyright": "© 2025 -2026 Shomajgori Foundation. All rights reserved.",
      "tagline": "Built for community impact",
      "images": [
        {
          "key": "footer-bg",
          "url": "",
          "alt": "",
          "sortOrder": 0
        }
      ]
    },
    "bn": {
      "name": "সমাজ গড়ি ফাউন্ডেশন",
      "description": "শিক্ষা, স্বাস্থ্য, সামাজিক এবং আর্থিক সম্পৃক্ততার মাধ্যমে কমিউনিটিকে শক্তিশালী করা",
      "legalName": "SHOMAJGORI FOUNDATION — A U.S. registered 501(c)(3) Private Foundation. EIN: 92-1345869.",
      "ctaTitle": "আমাদের সাথে যোগ দিন",
      "ctaText": "আপনার কমিউনিটির উন্নয়নে অংশগ্রহণ করুন এবং ইতিবাচক পরিবর্তন আনুন।",
      "ctaButtonText": "স্বেচ্ছাসেবক হন",
      "ctaButtonLink": "#volunteer",
      "menuHeading": "মেনু",
      "menuLinks": [
        {
          "label": "আমাদের সম্পর্কে",
          "href": "/#about"
        },
        {
          "label": "প্রোগ্রাম",
          "href": "/#programs"
        },
        {
          "label": "প্রভাব",
          "href": "/#impact"
        },
        {
          "label": "গ্যালারি",
          "href": "/gallery"
        }
      ],
      "connectHeading": "যুক্ত হোন",
      "connectLinks": [
        {
          "label": "যোগাযোগ",
          "href": "/#contact"
        },
        {
          "label": "চলমান কার্যক্রম",
          "href": "/#activities"
        },
        {
          "label": "স্বেচ্ছাসেবক হন",
          "href": "#volunteer"
        }
      ],
      "contactHeading": "যোগাযোগ",
      "copyright": "© ২০২৫ -২০২৬ সমাজ গড়ি ফাউন্ডেশন। সকল অধিকার সংরক্ষিত।",
      "tagline": "কমিউনিটির জন্য তৈরি",
      "images": [
        {
          "key": "footer-bg",
          "url": "",
          "alt": "",
          "sortOrder": 0
        }
      ]
    }
  },
  "volunteer_form": {
    "en": {
      "title": "Join as a Volunteer",
      "nameLabel": "Full Name",
      "namePlaceholder": "Enter your name",
      "emailLabel": "Email",
      "emailPlaceholder": "Enter your email",
      "phoneLabel": "Phone Number",
      "phonePlaceholder": "Enter your phone number",
      "interestLabel": "Area of Interest",
      "interestPlaceholder": "Select an area",
      "interestOptions": [
        {
          "value": "education",
          "label": "Education"
        },
        {
          "value": "health",
          "label": "Health"
        },
        {
          "value": "social",
          "label": "Social"
        },
        {
          "value": "digital",
          "label": "Digital Literacy"
        },
        {
          "value": "other",
          "label": "Other"
        }
      ],
      "availabilityLabel": "Availability",
      "availabilityOptions": [
        {
          "value": "weekdays",
          "label": "Weekdays"
        },
        {
          "value": "weekends",
          "label": "Weekends"
        },
        {
          "value": "flexible",
          "label": "Flexible"
        }
      ],
      "messageLabel": "Message (Optional)",
      "messagePlaceholder": "Why do you want to volunteer?",
      "submitText": "Submit Application",
      "submittingText": "Submitting...",
      "successTitle": "Thank You!",
      "successMessage": "Your application has been submitted successfully. We will contact you soon.",
      "errorMessage": "Failed to submit your application. Please try again or email us directly.",
      "retryText": "Try Again"
    },
    "bn": {
      "title": "স্বেচ্ছাসেবক হিসেবে যোগ দিন",
      "nameLabel": "পূর্ণ নাম",
      "namePlaceholder": "আপনার নাম লিখুন",
      "emailLabel": "ইমেইল",
      "emailPlaceholder": "আপনার ইমেইল লিখুন",
      "phoneLabel": "ফোন নম্বর",
      "phonePlaceholder": "আপনার ফোন নম্বর লিখুন",
      "interestLabel": "আগ্রহের ক্ষেত্র",
      "interestPlaceholder": "নির্বাচন করুন",
      "interestOptions": [
        {
          "value": "education",
          "label": "শিক্ষা"
        },
        {
          "value": "health",
          "label": "স্বাস্থ্য"
        },
        {
          "value": "social",
          "label": "সামাজিক"
        },
        {
          "value": "digital",
          "label": "ডিজিটাল সাক্ষরতা"
        },
        {
          "value": "other",
          "label": "অন্যান্য"
        }
      ],
      "availabilityLabel": "সময় পাওয়া যায়",
      "availabilityOptions": [
        {
          "value": "weekdays",
          "label": "সপ্তাহের দিন"
        },
        {
          "value": "weekends",
          "label": "সপ্তাহান্তে"
        },
        {
          "value": "flexible",
          "label": "নমনীয়"
        }
      ],
      "messageLabel": "বার্তা (ঐচ্ছিক)",
      "messagePlaceholder": "কেন আপনি স্বেচ্ছাসেবক হতে চান?",
      "submitText": "জমা দিন",
      "submittingText": "জমা দেওয়া হচ্ছে...",
      "successTitle": "ধন্যবাদ!",
      "successMessage": "আপনার আবেদন সফলভাবে জমা হয়েছে। আমরা শীঘ্রই আপনার সাথে যোগাযোগ করব।",
      "errorMessage": "আবেদন পাঠাতে সমস্যা হয়েছে। আবার চেষ্টা করুন বা সরাসরি ইমেইল করুন।",
      "retryText": "আবার চেষ্টা করুন"
    }
  },
  "founder_modal": {
    "en": {
      "title": "A Message from Our Founder",
      "content": "Over 30 years ago, I left my home in Bangladesh to pursue a better future in the United States. From working as a security guard to retiring as an aerospace engineer at Boeing, my journey has been one of perseverance, growth, and gratitude. Today, as I look back on my blessings, I feel an overwhelming desire to give back to the community that shaped me—the village of Vogdaburi.\n\nIn 2021, I made a life-changing decision: to retire early and return to Bangladesh with a single mission—empower the people of Vogdaburi. I want to invest in the future of my homeland, not through charity, but through opportunity. I am committed to creating lasting change by providing access to education, healthcare, and economic growth. My goal is simple: to help the people of Vogdaburi thrive, just as I was fortunate to do.\n\nVogdaburi is where my story began. I spent many summers here with my grandmother, and those childhood memories are the foundation of my passion for this village. But over the years, I've seen the challenges the community faces. Despite their struggles, the people of Vogdaburi possess incredible potential, and it is that potential I am determined to help unlock.\n\nIn partnership with Foundation for Charitable Activities in Bangladesh (FCAB), we are building a sustainable community in Vogdaburi, starting with a 12-acre plot of land I inherited from my father. This land, which includes a pond with deep family significance, will become a hub for education, healthcare, and development programs designed to empower the next generation.\n\nWe've conducted a comprehensive survey of the 5,611 people who live in Vogdaburi—understanding their needs, their strengths, and the opportunities available. From farmers and small business owners to young people eager for education, every individual has something to offer. Our goal is to connect these people with the resources they need to break free from poverty and build a better life.\n\nWe have already begun work on the community center, which will serve as a gathering place for education, healthcare, and social services. But this is only the beginning. The vision for Vogdaburi is much larger: we aim to create a model village that offers opportunities for all, including facilities like homes for the elderly, an orphanage, and support for the homeless.\n\nBut none of this is possible without your support. Whether through moral encouragement, financial donations, or spreading the word about our mission, every contribution counts. Together, we can create a future of hope, opportunity, and sustainability for Vogdaburi—a future where no one is left behind.\n\nThank you for being part of this journey. I am deeply grateful for your support and excited for the difference we can make together.",
      "signature": "Zakir Hossain\nFounder, Shomajgori Foundation",
      "closeButtonText": "Close",
      "enabled": true,
      "delaySeconds": 10
    },
    "bn": {
      "title": "আমাদের প্রতিষ্ঠাতার বার্তা",
      "content": "৩০ বছর আগে, আমি একটি উন্নত ভবিষ্যতের খোঁজে বাংলাদেশ ছেড়ে মার্কিন যুক্তরাষ্ট্রের পথে পাড়ি দিয়েছিলাম।\n\nনিরাপত্তা রক্ষী থেকে শুরু করে বোয়িং এয়ারক্রাফ্টে বিমান প্রযুক্তি প্রকৌশলী হিসেবে অবসর নেওয়া—আমার জীবনযাত্রা ছিল অধ্যবসায়, শেখার অভিজ্ঞতা এবং কৃতজ্ঞতার একটি পথ। আজ, যখন আমি আমার অর্জনগুলোর দিকে তাকাই, তখন আমার মধ্যে একটি প্রবল ইচ্ছা জাগে—সেই সম্প্রদায়কে কিছু দিয়ে ফিরিয়ে দেওয়ার, যা আমাকে গড়ে তুলেছে—ভোগদাবুরি গ্রামকে।\n\n২০২১ সালে আমি একটি জীবন পরিবর্তনকারী সিদ্ধান্ত নিয়েছিলাম: আমি আগে অবসরে চলে আসি এবং একটি একক লক্ষ্য নিয়ে বাংলাদেশে ফিরি—ভোগদাবুরির মানুষদের ক্ষমতায়ন করা। আমি চ্যারিটির মাধ্যমে নয়, বরং সুযোগের মাধ্যমে আমার জন্মভূমির ভবিষ্যতে বিনিয়োগ করতে চাই। আমি শিক্ষার, স্বাস্থ্যসেবার এবং অর্থনৈতিক উন্নয়নের মাধ্যমে স্থায়ী পরিবর্তন আনতে প্রতিশ্রুতিবদ্ধ। আমার লক্ষ্য সহজ: ভোগদাবুরির মানুষদের সমৃদ্ধি অর্জনে সহায়তা করা, যেমনভাবে আমি নিজেকে ভাগ্যবান মনে করেছি।\n\nভোগদাবুরি আমার গল্পের সূচনা স্থান। এখানে আমি অনেক গ্রীষ্মকাল আমার দাদীর সঙ্গে কাটিয়েছি, আর সেই শৈশবের স্মৃতিই আমার এই গ্রামের প্রতি আগ্রহের ভিত্তি। কিন্তু সময়ের সঙ্গে সঙ্গে আমি দেখেছি, সম্প্রদায়টি কত ধরনের চ্যালেঞ্জের মুখোমুখি। তাদের সংগ্রামের মাঝেও, ভোগদাবুরির মানুষদের মধ্যে রয়েছে অসাধারণ সম্ভাবনা, এবং সেটি উন্মুক্ত করতে আমি দৃঢ় প্রতিজ্ঞ।\n\nফাউন্ডেশন ফর চ্যারিটেবল অ্যাক্টিভিটিজ ইন বাংলাদেশ (FCAB)-এর সঙ্গে অংশীদার হয়ে, আমরা ভোগদাবুরিতে একটি টেকসই সম্প্রদায় গড়ে তুলছি। এর শুরু হচ্ছে আমার পিতার থেকে উত্তরাধিকার সূত্রে প্রাপ্ত ১২ একর জমি থেকে। এই জমি, যার মধ্যে রয়েছে একটি পুকুর যার পরিবারে গভীর তাৎপর্য রয়েছে, হবে শিক্ষা, স্বাস্থ্যসেবা এবং উন্নয়নমূলক কার্যক্রমের কেন্দ্র।\n\nআমরা ভোগদাবুরির ৫,৬১১ জন মানুষের উপর একটি বিস্তৃত জরিপ করেছি—তাদের চাহিদা, শক্তি এবং উপলব্ধ সুযোগগুলো বোঝার জন্য। কৃষক ও ছোট ব্যবসায়ী থেকে শুরু করে শিক্ষার জন্য আগ্রহী যুবকদের সবাই কিছু না কিছু অবদান রাখতে পারে। আমাদের লক্ষ্য তাদের প্রয়োজনীয় সম্পদগুলোর সঙ্গে সংযোগ স্থাপন করা, যাতে তারা দারিদ্র্য থেকে মুক্তি পেয়ে উন্নত জীবন গড়তে পারে।\n\nআমরা ইতিমধ্যেই কমিউনিটি সেন্টারের কাজ শুরু করেছি, যা শিক্ষা, স্বাস্থ্যসেবা এবং সামাজিক সেবার জন্য একটি মিলনক্ষেত্র হিসেবে কাজ করবে। কিন্তু এটি কেবল শুরু। ভোগদাবুরির জন্য আমাদের ভিশন আরও বড়: আমরা একটি মডেল গ্রাম গড়তে চাই, যেখানে সবাইকে সুযোগ দেওয়া হবে—বয়স্কদের জন্য বাসস্থান, অনাথ শিশুদের জন্য ঘর এবং গৃহহীনদের জন্য সহায়তা সহ।\n\nকিন্তু এটি আপনার সহায়তা ছাড়া সম্ভব নয়। তা হোক মানসিক উৎসাহ, আর্থিক অনুদান, বা আমাদের মিশনটি প্রচার করা—প্রত্যেকটি অবদান গুরুত্বপূর্ণ। একসাথে, আমরা ভোগদাবুরির জন্য আশা, সুযোগ এবং টেকসইতার একটি ভবিষ্যৎ তৈরি করতে পারি—একটি ভবিষ্যৎ যেখানে কেউ পিছিয়ে থাকবে না।\n\nএই যাত্রায় আমাদের সঙ্গে থাকার জন্য আপনাকে ধন্যবাদ। আমি আপনার সহায়তার জন্য গভীরভাবে কৃতজ্ঞ এবং আমরা একসাথে যে পরিবর্তন আনতে পারি তা নিয়ে উচ্ছ্বসিত।",
      "signature": "জাকির হোসেন\nফাউন্ডার, সমাজ গড়ি ফাউন্ডেশন",
      "closeButtonText": "বন্ধ করুন",
      "enabled": true,
      "delaySeconds": 10
    }
  },
  "gallery_page": {
    "en": {
      "seoTitle": "Gallery | Shomajgori Foundation",
      "seoDescription": "Photos and videos from Shomajgori Foundation education, social, and community development programs.",
      "title": "Photo & Video Gallery",
      "subtitle": "Photos and videos from our community development programs",
      "allLabel": "All",
      "emptyText": "No media found in this category"
    },
    "bn": {
      "seoTitle": "গ্যালারি | Shomajgori Foundation",
      "seoDescription": "সমাজ গড়ি ফাউন্ডেশনের শিক্ষা, সামাজিক ও কমিউনিটি উন্নয়ন কার্যক্রমের ছবি ও ভিডিও।",
      "title": "ফটো ও ভিডিও গ্যালারি",
      "subtitle": "আমাদের কমিউনিটি উন্নয়ন কার্যক্রমের ছবি এবং ভিডিও",
      "allLabel": "সব",
      "emptyText": "এই ক্যাটাগরিতে কোন মিডিয়া নেই"
    }
  },
  "analytics_page": {
    "en": {
      "seoTitle": "Analytics | Shomajgori Foundation",
      "seoDescription": "Impact metrics and community development statistics from Shomajgori Foundation.",
      "title": "Impact Analytics",
      "subtitle": "Real-time monitoring of our programs and community impact",
      "refreshText": "Refresh Data",
      "refreshedLabel": "Refreshed",
      "errorText": "Failed to fetch data from Google Sheets",
      "summaryCards": [
        {
          "metric": "familiesServed",
          "title": "Families Served",
          "description": "Families directly served through SHOMAJGORI programs"
        },
        {
          "metric": "tutoringEnrollment",
          "title": "Tutoring Enrollment",
          "description": "Number of students enrolled in tutoring programs"
        },
        {
          "metric": "studentImprovement",
          "title": "Student Improvement",
          "description": "Percentage of students showing academic improvement"
        },
        {
          "metric": "youthMentored",
          "title": "Youth Mentored",
          "description": "Young people receiving ongoing mentoring and guidance"
        },
        {
          "metric": "localLeadersEmpowered",
          "title": "Local Leaders",
          "description": "Community members serving in leadership roles"
        },
        {
          "metric": "roleplaySessions",
          "title": "Roleplay Sessions",
          "description": "Creative dialogues building awareness and talent"
        },
        {
          "metric": "healthParticipants",
          "title": "Health Participants",
          "description": "Community members reached through health activities"
        },
        {
          "metric": "communityPrograms",
          "title": "Community Programs",
          "description": "Community programs initiated and implemented"
        },
        {
          "metric": "financialSustainability",
          "title": "Financial Sustainability",
          "description": "% of operational costs covered by local income"
        },
        {
          "metric": "livesImpacted",
          "title": "Lives Impacted",
          "description": "Total community members reached through all programs"
        }
      ],
      "detailButtonText": "Get More Detailed View",
      "backText": "Back to Summary",
      "yearLabel": "Target Year",
      "years": [
        "2025",
        "2024",
        "2023"
      ],
      "metricLabel": "Impact Metric",
      "loadingText": "Loading...",
      "noDataText": "No data available",
      "annualTargetLabel": "Annual Target",
      "totalAchievedLabel": "Total Achieved",
      "successRateLabel": "Success Rate",
      "focusAreaLabel": "Focus Area",
      "monthlyChartTitle": "Monthly Performance",
      "actualAmountLabel": "Actual Amount",
      "quarterlyChartTitle": "Quarterly Achievement (%)",
      "achievementRateLabel": "Achievement Rate (%)",
      "annualProgressTitle": "{year} Annual Target Progress",
      "progressLabel": "Progress",
      "annualGoalLabel": "Annual Goal",
      "currentTotalLabel": "Current Total",
      "matrixTitle": "Interactive Impact Matrix",
      "matrixChartUrl": "https://docs.google.com/spreadsheets/d/e/2PACX-1vSdXkCAqK0oUxU4lfay0EcgqpfcjqWwyrw1RHc1lH-M269fp_F1QhZTQvUpJoTgKtholmzeNroa8cKo/pubchart?oid=1470004999&format=interactive"
    },
    "bn": {
      "seoTitle": "বিশ্লেষণ | Shomajgori Foundation",
      "seoDescription": "সমাজ গড়ি ফাউন্ডেশনের প্রভাব, কার্যক্রম ও কমিউনিটি উন্নয়নের পরিসংখ্যান।",
      "title": "বিশ্লেষণ ও পরিসংখ্যান",
      "subtitle": "আমাদের কাজের প্রভাব এবং অগ্রগতি রিয়েল-টাইমে দেখুন",
      "refreshText": "রিফ্রেশ",
      "refreshedLabel": "আপডেট",
      "errorText": "Google Sheets থেকে ডেটা আনতে ব্যর্থ",
      "summaryCards": [
        {
          "metric": "familiesServed",
          "title": "পরিবার উপকৃত",
          "description": "সরাসরি কর্মসূচির মাধ্যমে উপকৃত পরিবার"
        },
        {
          "metric": "tutoringEnrollment",
          "title": "শিক্ষার্থী তালিকাভুক্তি",
          "description": "টিউরিং প্রোগ্রামে শিক্ষার্থীর সংখ্যা"
        },
        {
          "metric": "studentImprovement",
          "title": "শিক্ষার্থীদের উন্নতি",
          "description": "একাডেমিক উন্নতি প্রদর্শনকারী শিক্ষার্থী"
        },
        {
          "metric": "youthMentored",
          "title": "মেন্টরিং প্রাপ্ত যুব",
          "description": "মেন্টরিং এবং নির্দেশনা প্রাপ্ত তরুণ"
        },
        {
          "metric": "localLeadersEmpowered",
          "title": "সম্পৃক্ত নেতৃবৃন্দ",
          "description": "নেতৃত্বে কাজ করা স্থানীয় সদস্য"
        },
        {
          "metric": "roleplaySessions",
          "title": "রোলপ্লে সেশন",
          "description": "সৃজনশীল সংলাপ ও সচেতনতামূলক সেশন"
        },
        {
          "metric": "healthParticipants",
          "title": "স্বাস্থ্য সুবিধাপ্রাপ্ত",
          "description": "স্বাস্থ্য সচেতনতামূলক কর্মসূচির সদস্য"
        },
        {
          "metric": "communityPrograms",
          "title": "সামাজিক কর্মসূচি",
          "description": "বাস্তবায়িত মোট সামাজিক কর্মসূচি"
        },
        {
          "metric": "financialSustainability",
          "title": "আর্থিক স্বনির্ভরতা",
          "description": "স্থানীয় আয়ের মাধ্যমে পরিচালিত ব্যয়"
        },
        {
          "metric": "livesImpacted",
          "title": "প্রভাবিত জীবন",
          "description": "কর্মসূচির মাধ্যমে উপকৃত মোট মানুষ"
        }
      ],
      "detailButtonText": "বিস্তারিত পরিসংখ্যান দেখুন",
      "backText": "পূর্বের পাতায় ফিরে যান",
      "yearLabel": "বছর নির্বাচন",
      "years": [
        "2025",
        "2024",
        "2023"
      ],
      "metricLabel": "মেট্রিক বিশ্লেষণ",
      "loadingText": "লোড হচ্ছে...",
      "noDataText": "কোনো ডেটা নেই",
      "annualTargetLabel": "বার্ষিক লক্ষ্য",
      "totalAchievedLabel": "মোট অর্জন",
      "successRateLabel": "অর্জনের হার",
      "focusAreaLabel": "ডোমেইন",
      "monthlyChartTitle": "মাসিক অগ্রগতি",
      "actualAmountLabel": "প্রকৃত পরিমাণ",
      "quarterlyChartTitle": "ত্রৈমাসিক অর্জন (%)",
      "achievementRateLabel": "অর্জনের হার (%)",
      "annualProgressTitle": "{year} বার্ষিক লক্ষ্য অর্জন",
      "progressLabel": "অগ্রগতি",
      "annualGoalLabel": "লক্ষ্যমাত্রা",
      "currentTotalLabel": "অর্জিত",
      "matrixTitle": "ইমপ্যাক্ট ম্যাট্রিক্স চার্ট (লাইভ)",
      "matrixChartUrl": "https://docs.google.com/spreadsheets/d/e/2PACX-1vSdXkCAqK0oUxU4lfay0EcgqpfcjqWwyrw1RHc1lH-M269fp_F1QhZTQvUpJoTgKtholmzeNroa8cKo/pubchart?oid=1470004999&format=interactive"
    }
  }
};
