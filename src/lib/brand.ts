// Brand config — hydrated at scaffold time by build_site.py from
// plan-input.json and the client record. All {{TOKENS}} are replaced
// by the scaffold step; this file should not be hand-edited after that.

export const brand = {
  slug: "homelyft-restoration-ms",
  displayName: "HomeLyft Restoration Gulfport",
  shortName: "HomeLyft Restoration Gulfport",
  legalName: "HomeLyft Restoration",
  // Registered DBA / trade name — filled by rename_site_sync.py the moment
  // the state approves the client's DBA filing (empty until then). When set,
  // the footer carries the "[legal] doing business as [DBA]" line and schema
  // declares it as the business name, so Google/BrightLocal find the new
  // name corroborated on the site before and during the GBP rename.
  dbaName: "HomeLyft Restoration Gulfport-24/7 Emergency Plumbing, Water & Fire Restoration",
  // THE BUSINESS NAME every name block prints (Santino 2026-12-06,
  // scripts/site_name_match.py): Google's public name for the main profile,
  // or the full new name once the rename switched the site. Read through
  // src/lib/siteName.ts googleNameOr(). Empty = each block's older field.
  googleName: "HomeLyft Restoration Gulfport-24/7 Emergency Plumbing, Water & Fire Restoration",
  // Brand name as text beside the header logo (Santino 2026-11-21): set
  // ONLY by the rename flow (header_name_rollout.py) from the Citations
  // Building stage on. false = logo only.
  headerName: true,
  domain: "homelyft.net",
  canonicalUrl: "https://homelyft.net",
  phone: "(228) 284-5200",
  phoneRaw: "+12282845200",
  hideMobileHeaderCall: false,
  // A2P/SMS-registration legal entity. When set, the estimate forms render
  // the carrier-compliant consent checkbox naming this entity (exact wording
  // matters to reviewers — do not paraphrase). Empty = generic consent only.
  smsConsentEntity: "Homelyft Restoration LLC",
  // Sitewide call-tracking number (2026-08-24). When BOTH fields are set,
  // a tiny inline script in BaseLayout swaps every visible phone mention
  // and tel: link to this number AFTER the page renders. The HTML source,
  // the JSON-LD in schema.ts, and anything crawlers/citation-checkers read
  // keep the canonical NAP number above — humans dial the tracked line,
  // Google sees consistent NAP. Empty = feature off (default at scaffold;
  // filled by the call-tracking provisioning step).
  trackingPhone: "(228) 900-9718",
  trackingPhoneRaw: "+12289009718",
  email: "info@homelyft.net",
  hours: "24/7",
  // AVAILABILITY 24/7 (Santino 2026-11-21, scripts/availability.py): calls are
  // answered 24/7 (the AI receptionist), every trade, default true; false only
  // when the client said not to. Separate from the emergency-SERVICE rule
  // (emergency_policy.py, the `hours` gate above). openingHoursSpec = the
  // schema hours (scripts/schema_hours.py): 24/7 when available, else the
  // real Google hours, else none.
  available247: true,
  openingHoursSpec: [{"days": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], "opens": "00:00", "closes": "23:59"}] as { days: string[]; opens: string; closes: string }[],
  foundedYear: "2004",
  primaryCity: "Gulfport",
  primaryState: "MS",
  // SERVICE REGION (Santino 2026-11-19): multi-metro clients name the region
  // on every region-wide surface (see src/lib/region.ts); city pages and the
  // address/NAP keep the city. Empty = one-metro client, city wording.
  serviceRegion: "Gulfport & the Mississippi Gulf Coast",
  serviceRegionDetail: "Biloxi, Ocean Springs, D'Iberville, Pascagoula, Bay St. Louis, Waveland",
  // primaryCity/primaryState = the #1 MARKETING city (headlines, coverage
  // copy). addressCity/addressState = where the business PHYSICALLY is.
  // They are usually the same and often diverge (DISS: Farrell PA office,
  // Youngstown OH target) — only the address pair may go in a PostalAddress.
  addressCity: "Gulfport",
  addressState: "MS",
  streetAddress: "1311 SPRING Street",
  postalCode: "39507",
  lat: "30.3886736",
  lng: "-89.0586991",
  placeId: "ChIJ5dJT_FQWnIgRzm4i4D1BgR4",
  googleCid: "2198109827142676174",
  imagesBase: "https://images.homelyft.net",
  googleMapsApiKey: "",
  // Analytics — set post-scaffold (scripts/analytics_set.py / create_ga4.py); no-op if empty
  ga4MeasurementId: "G-CY001B6T82",
  clarityProjectId: "zlubsp6n1d",
  logoUrl: "/images/logo.png?v=20261214",  // version bump = browsers fetch the trimmed logo now (Santino 12-14)
  licenseNumbers: ["RO 2728"] as string[],
  licenseAuthority: "",
  // State license-verification page — the footer links the license number here.
  licenseLookupUrl: "",
  licenseType: "",
  // Operator-confirmed "licensed & insured" attestation from plan-input.json —
  // lets the TrustStrip show the badge before a license number is on file.
  licensedInsuredAttested: false as boolean,
  certifications: ["IICRC Certified Firm", "IICRC WRT (Water)", "IICRC ASD (Structural Drying)", "EPA Lead-Safe Certified", "IICRC FSRT (Fire & Smoke)", "IICRC AMRT (Mold)", "OSHA Trained", "Fortified-Building-Roofing-MS-WindStorm-Certified"] as string[],
  trustBadges: ["IICRC Certified Firm", "Licensed & Insured", "24/7 Emergency Service", "Local, Independently Owned", "Full Service Under One Roof"] as string[],
  jobPhotos: ["https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785514205030/job-photos/posted/gbp-AF1QipNqJ6o2po0N7zP9GRTr0B4DqKXRKr7vVFOvMuBd.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785514205030/job-photos/posted/gbp-AF1QipPN8Mgwn6gXgq_QvU4WSVAK36jIMhHQ3zuh_RMp.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785514205030/job-photos/posted/gbp-AF1QipMFz4cj4KtzeP8CKfj5ZsQEhsmcV_nzL9p7nhyM.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785514205030/job-photos/posted/gbp-AF1QipMT9sZD9bOavCV-7C-HLmxFr35qWImQeaqrvYoD.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785514205030/job-photos/posted/gbp-AF1QipNxRxCHu1koytgSm7uq4NEN_CxIoBOmG1c2QpDu.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785514205030/job-photos/posted/gbp-AF1QipM2Da1OC5snTg7UOgBsPdq1vWu-ZuCMJ_KoLm02.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785514205030/job-photos/posted/gbp-AF1QipPuw011hGmy4hSMOpiza82csy8yEuTzqik_Sht4.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785514205030/job-photos/posted/gbp-AF1QipMzJhwpXaW9W2GmcdZFQsxw8BVEPvgKuWJIYjRh.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785514205030/job-photos/posted/gbp-AF1QipP06M2mfg4b9QJrf58tzrFsP3hp7XdYGMxL4Ftw.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785514205030/job-photos/posted/gbp-AF1QipPle74MRg-jyp0WPSOeyNTNB6ts9BkoDQwSBUM2.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785514205030/job-photos/posted/gbp-AF1QipOI3N5JkkPZgL1M1fGwRelh0OV9CXZXwIHrJLZZ.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785514205030/job-photos/posted/gbp-AF1QipNoURbIuoldbfGbaU513Bh-o8hZvA7rlZndrAqY.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785514205030/job-photos/posted/gbp-AF1QipM8HA2p0t46SIOQEklc4hFCOGiuk7fEs1eTGvNJ.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785514205030/job-photos/posted/gbp-AF1QipOHSK4d0pRb-qnpY8qreYBeIfWrfB7AqpGG1MVq.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785514205030/job-photos/posted/gbp-AF1QipMj_Oyny_8q1lXaDZ69RFkkpjq4W68atItlxnH2.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785514205030/job-photos/posted/gbp-AF1QipOEIzjU133tvp5RfbA0BYA6dFXGnHkexMI5ji3x.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785514205030/job-photos/posted/gbp-AF1QipPrMC6_aKt3KJvucgoU8z2dURWJvBb33vD50MpX.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785514205030/job-photos/posted/gbp-AF1QipOXuq6-tOJOwi7lbHeS2EfEWxkNmge-w52VxrMq.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785514205030/job-photos/posted/gbp-AF1QipOaucENF4Hg_UmuRYcHSC2kwv3rdCpSRmkzCu6v.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785514205030/job-photos/posted/gbp-AF1QipPtpCUYkdP7DNUuXh2CLPb7SvEPcmtb1htf9Njo.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785514205030/job-photos/posted/gbp-AF1QipN-GgfFCGIQGLMf317d2Ogzc3AEwkygh4iBIiIQ.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785514205030/job-photos/posted/gbp-AF1QipOGmJDBOIxChUleh-rZEwR44zvrsL5JmHoLP4Ri.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785514205030/job-photos/posted/gbp-AF1QipM0dDcSQJLOyi6yMmHui2Nsuu6jaM9a3Ajgv6iu.jpg", "https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1785514205030/job-photos/posted/gbp-AF1QipN-JT5-I-wW5OkZ5HU8sq51qwcDYE5zgKPBSbQI.jpg"] as string[],
  sameAsUrls: ["https://www.homelyft.net/", "https://www.facebook.com/61560770035871/mentions/", "https://www.facebook.com/p/HomeLyft-Restoration-61560770035871/", "https://maps.google.com/maps?cid=2198109827142676174", "https://www.yelp.com/biz/homelyft-restoration-gulfport", "https://www.bbb.org/us/ms/gulfport/profile/restoration-companies/homelyft-restoration-0523-235903913", "https://homeguide.com/ms/gulfport/water-damage-restoration/homelyft-restoration-_ZLeDzvnC"] as string[],
  credentials: [{"name": "Contractor License", "kind": "license", "number": "RO 2728", "state": "MS", "holder": "company"}, {"name": "IICRC Certified Firm", "kind": "certification", "authority": "IICRC", "holder": "company"}, {"name": "IICRC WRT (Water)", "kind": "certification", "authority": "IICRC", "holder": "technicians", "course": "WRT"}, {"name": "IICRC ASD (Structural Drying)", "kind": "certification", "authority": "IICRC", "holder": "technicians", "course": "ASD"}, {"name": "EPA Lead-Safe Certified", "kind": "certification", "authority": "U.S. EPA", "holder": "company"}, {"name": "IICRC FSRT (Fire & Smoke)", "kind": "certification", "authority": "IICRC", "holder": "technicians", "course": "FSRT"}, {"name": "IICRC AMRT (Mold)", "kind": "certification", "authority": "IICRC", "holder": "technicians", "course": "AMRT"}, {"name": "OSHA Trained", "kind": "certification", "holder": "company"}, {"name": "Fortified-Building-Roofing-MS-WindStorm-Certified", "kind": "certification", "holder": "company"}] as { name: string; kind: string; number?: string; authority?: string; url?: string; since?: string; state?: string; holder?: string; course?: string }[],
  credentialsLine: [{"text": "Licensed in MS (#RO 2728)"}, {"text": "IICRC-certified technicians (WRT, ASD, FSRT, AMRT)"}, {"text": "IICRC Certified Firm"}, {"text": "EPA Lead-Safe Certified"}] as { text: string; url?: string }[],
  // GBP rating fields — synced from the live Google Business Profile by
  // scripts/sync_brand_reviews.py; never hand-edited (real ratings only).
  gbpRatingValue: "5.0",
  gbpReviewCount: "74",
  gbpReviews: [
    { author: "Lien", rating: 4, text: "Homelyft service was great ! I highly recommend .", when: "October 2026" },
    { author: "Stephanie", rating: 5, text: "We are pleased with how family oriented the mitigation experience was. It was nice to have management actually care about our home, and it not be just another jobsite. They can be trusted to stand by word, which means a lot. Workers are skilled and respectful and the managers are engaged to ensure…", when: "October 2026" },
    { author: "Laura", rating: 5, text: "Thank you for your hard work. Everything went well thank you🙏", when: "October 2026" },
    { author: "Sheryl", rating: 5, text: "Homelyft Restoration did an outstanding job! They were knowledgeable, reasonable, and very efficient. I highly recommend them!!", when: "October 2026" },
    { author: "Lynne", rating: 5, text: "My floors were re-leveled and new VLP was put down. Floors are great and they did a wonderful job.", when: "October 2026" },
    { author: "Amy", rating: 5, text: "Our experience with HomeLyft was fantastic! Terry and his crew were very professional, fair, fast and easy to work with. I would, and have, recommend HomeLyft to others in the area.", when: "October 2026" },
  ] as { author: string; rating: number; text: string; when: string }[],
  tagline: "Full service under one roof, from the first call to the final rebuild. Local, independently owned, and answering 24/7 across the Mississippi Gulf Coast.",
  ctaLabel: "24/7 Emergency Line",
  // Vertical trade-identity copy — resolved at scaffold time from
  // templates/{vertical}/vertical-tokens.json (see scripts/verticals.py).
  // Components must use these instead of hardcoding a trade phrase.
  // vertical gates layout too: restoration is call-first, so the homepage
  // hero renders NO estimate form there (Santino 2026-09-11).
  vertical: "restoration",
  tradeNoun: "restoration",
  specialistPhrase: "Damage Restoration Specialists",
  announcementSuffix: "24/7 Emergency Response",
  homeAboutBlurb: "HomeLyft Restoration Gulfport serves Gulfport and the surrounding MS area with professional damage restoration for homes and businesses. From the first emergency call to the final walkthrough, our team manages the entire recovery, and we answer the phone 24/7, so help is on the way the moment something goes wrong.",
} as const;

export const entityId = `${brand.canonicalUrl}/#identity`;
