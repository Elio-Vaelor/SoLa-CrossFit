export interface Program {
  id: string;
  anchorId?: string;
  kicker: string;
  kickerTone: 'primary' | 'secondary';
  title: string;
  description: string;
  actionLabel: string;
  actionType: 'link' | 'modal';
  actionHref?: string;
  defaultTrack?: ExperienceTrack;
  metaLabel: string;
  imageUrl: string;
  imageAlt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  avatarUrl: string;
  rating: number;
}

export type ScheduleDayKey = 'mwf' | 'tth' | 'sat';

export interface ScheduleClass {
  time: string;
  program: string;
  focus: string;
  coach: string;
  tone: 'primary' | 'secondary';
}

export interface ScheduleDay {
  key: ScheduleDayKey;
  label: string;
  classes: ScheduleClass[];
}

export type ExperienceTrack =
  | 'Brand new to CrossFit (On-Ramp)'
  | 'Some gym experience (Free Trial WOD)'
  | 'Experienced CrossFitter / Drop-In';

export interface IntroBooking {
  id: string;
  name: string;
  email: string;
  experience: ExperienceTrack;
  preferredClass?: string;
  submittedAt: string;
}

export const GYM_INFO = {
  name: 'SoLa CrossFit',
  locationShort: 'South Lamar · Austin',
  addressShort: '2119 Goodrich Ave · South Lamar',
  addressFull: '2119 Goodrich Avenue, Austin, TX 78704',
  addressLines: ['2119 Goodrich Ave', 'Austin, TX 78704'],
  ratingText: '4.9 ★ (166+ Google Reviews)',
  ratingScore: '4.9 / 5.0',
  reviewCount: '166+',
  hoursWeekday: 'Mon–Fri: 5:45 AM – 7:30 PM',
  hoursSaturday: 'Sat: 8:00 AM – 1:00 PM',
  email: 'hello@solacrossfit.com',
  heroImageUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrBBpXMdCnr-REKhSzi9hQbXiVdyUykIBXXtH9b8pQAK4yzcC2hK9UQHfYn9T40mZG5Wdzb8xFezEqQfHfrJ2NiTwHsJV9GYAYRi4TqwfTp9lGsM-VXpHdD1nQ8cJUOsV3lqQymUCO-LVFxWFVjKDbXOz4RiDtFjxE5t9rgmJNR7i7tKAnw2tQ30o7SnQBktrBHjTm2HE7FgAd3XOHefkH5H8OywEXibvWw3wWv3D3xboWQ',
  heroImageAlt:
    'Athletes training together in a coach-led class inside SoLa CrossFit on South Lamar',
};

export const PROGRAMS: Program[] = [
  {
    id: 'wod',
    kicker: 'Coach-Led · 60 Min',
    kickerTone: 'primary',
    title: 'Daily CrossFit WODs',
    description:
      'High-energy functional training blending barbell strength, metabolic conditioning, and bodyweight skill work—scaled to your exact ability level every day.',
    actionLabel: 'View Class Times',
    actionType: 'link',
    actionHref: '#schedule',
    metaLabel: 'Mon–Sat',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrB977B0GJSNWBrWVBz7qDH0W0teJBts0C8hz0FvT0TyijNSSRqRwCyAa6dGURFWu1whQkU00l4OBMh7c2SMjIqBNHR4O-3H79iOzHjVN_izB1Fr9O5-lt-C7KZy6qWNbHLN4zaJONqHeowVJ2Z_VPvZ3z8nIRfYy44FXolBbQag5mi5mbrmFnBThcvlyzlflIHnQ32gr3jPaR4lr-FELXacjpH8JPAC0HHIp64rS7tjcj3zM9U',
    imageAlt:
      'Coach guiding athletes through a Daily CrossFit WOD with kettlebells and rowers',
  },
  {
    id: 'on-ramp',
    anchorId: 'beginners',
    kicker: '1-on-1 Onboarding · 3 Sessions',
    kickerTone: 'secondary',
    title: 'On-Ramp Foundations',
    description:
      'New to CrossFit? Start with private coaching sessions to learn core lifts, pacing, and mobility at your own pace before stepping into group classes.',
    actionLabel: 'Book Free Intro',
    actionType: 'modal',
    defaultTrack: 'Brand new to CrossFit (On-Ramp)',
    metaLabel: 'Beginners',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDFpmvr8pPgHxjr0AUOkKR0bW5BcRh8tnheL7EtVpTI56j4sZL6LkhQG1emLlhmd0YAciAymSO8NsEiTO0TyDO22TkJNvFO21ae5SJVKgJze3fGDnHmzoO-m2yaNRdUJeOa3NWadOwTEKQfbhksgvkPKI2hj1Di82c1Vuv7Bc98zxGbRxXDT2INbnSlHSHaSSEunmah8nEunFj3CAnQHYBn_yiyrkb0SeUB9slufAlk2PoZ7KAhd-C0',
    imageAlt:
      'Coach teaching foundational barbell squat mechanics one-on-one to a beginner',
  },
  {
    id: 'oly',
    kicker: 'Barbell & Strength · Platforms',
    kickerTone: 'primary',
    title: 'Open Gym & Olympic Lifting',
    description:
      'Dial in your snatch, clean & jerk, or accessory strength work with dedicated lifting platforms, calibrated bumper plates, and coach feedback.',
    actionLabel: 'See Open Hours',
    actionType: 'link',
    actionHref: '#schedule',
    metaLabel: 'All Access',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCzPZmPgLQfqGpgbKUADItPcIe5s4wwEewLXFKDTjTT_AtrOitiB2FiPe-qYtp8naUr3gjjI9xaDBRl9TvqaaPjSyaNAsQ5BNn8JlgpZnY3wDlVlahEdIhO_DCgfDmBysvx5WSJTZs7VJuBbdNigISEHAqytv393R-FxYt21aSSLV8jK-BqbEtkXYiUiw-GTDXOILE7_GBZPco4bMIbDFYct5zGfVA-aMdP7_a10O0fYfkzbXE',
    imageAlt: 'Athlete preparing for an Olympic clean and jerk on a lifting platform',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'maya',
    name: 'Maya Rodriguez',
    role: 'Member since 2022 · 6:00 AM Crew',
    quote:
      '“I walked into On-Ramp terrified of barbells. Coach Dani broke down every movement without any ego, and now the 6:00 AM South Lamar crew is the reason I never hit snooze.”',
    avatarUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCm8aXbsheIXDGtTRJDx0SP3iqzWbnJzsF4UGESmUfSxMhyPEu1QoMu4Q8aMHmI1z_78LEhLS6tTTojEUA92uuE9NsensUNW-PHQqnLCtFhiTctVBrXL_LxwNctEyIWo2jqtUemn18Wk6TwYUZ32ZfpUcoND_d1TG419CYl5C6-w-JSGi34wuEhHpZZjVFsjjypMwqW3qV9aMbxcqXgSzH4jQU6HUxw95P20cfRlIA0P1ZHg3I',
    rating: 5,
  },
  {
    id: 'marcus',
    name: 'Marcus Vance',
    role: 'Member since 2021 · 5:30 PM Class',
    quote:
      '“After a knee injury kept me out of gyms for two years, the coaches here scaled every WOD smartly so I could rebuild strength safely. Best coaching staff in Austin, hands down.”',
    avatarUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBSvKtFW9_GEda2_IZxMtk2IxFwsM2CxMd8eDsTLlmn8cjNgB3Vv8RLj4_8EUXkb_7ozEf2ddIrwqGSzXqHMtxakO00hI3mIoWHINq9Pp5wpaWgbfR_hmMwDs13I50-i1YuS5AQm__rkYDkMzchCvSMzQBF271SAERpMq4V4oA-YGx7j2u_bBJF6kqSxQSpH_ftHJut-_J9KnFN5IcqWqH1OaoPixmS74o1tXpnqw3wNoLWvGk4YA',
    rating: 5,
  },
  {
    id: 'elena',
    name: 'Elena Kim',
    role: 'Member since 2023 · Noon & Sat WODs',
    quote:
      '“I dropped in from out of town three years ago and never left once I moved to Zilker. Clean equipment, open bay doors, and Saturday partner WODs that turn strangers into friends.”',
    avatarUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDdzryPoVt95lUEDrZdZDSQxO8H607tCEM2CLji-QqggpkfObYnnhIcarf81iWWE3PRWMytJFTVi-mh8Yzq4ttXdN1B8-XZqJq7Dplfw-Frgit4jLpm4v4DEGXltf_NOh_e5IdEPifRWx7TDP7-f5KH32RoLreZ_tnV2xcku6vIP-3XE4NcRYgD4gitOeqlYFBo1KQUTvncIovnCoo5BG4FIsUgqUXbTYwWZMu7_acij4q3QlqP',
    rating: 5,
  },
];

export const SCHEDULE_DAYS: ScheduleDay[] = [
  {
    key: 'mwf',
    label: 'Mon / Wed / Fri',
    classes: [
      {
        time: '06:00 AM',
        program: 'Daily CrossFit WOD',
        focus: 'Strength + Metcon · Scaled for all levels',
        coach: 'Coach Dani',
        tone: 'primary',
      },
      {
        time: '07:00 AM',
        program: 'Daily CrossFit WOD',
        focus: 'Strength + Metcon · Scaled for all levels',
        coach: 'Coach Dani',
        tone: 'primary',
      },
      {
        time: '12:00 PM',
        program: 'Noon Express WOD',
        focus: '60-min Lunch Hour Conditioning',
        coach: 'Coach Jordan',
        tone: 'primary',
      },
      {
        time: '04:30 PM',
        program: 'Open Gym & Oly Lifting',
        focus: 'Dedicated Platforms · Snatch & Clean Technique',
        coach: 'Coach Sam',
        tone: 'secondary',
      },
      {
        time: '05:30 PM',
        program: 'Daily CrossFit WOD',
        focus: 'Strength + Metcon · Scaled for all levels',
        coach: 'Coach Sam',
        tone: 'primary',
      },
    ],
  },
  {
    key: 'tth',
    label: 'Tue / Thu',
    classes: [
      {
        time: '06:00 AM',
        program: 'Daily CrossFit WOD',
        focus: 'Engine & Gymnastics · Scaled for all levels',
        coach: 'Coach Jordan',
        tone: 'primary',
      },
      {
        time: '09:30 AM',
        program: 'On-Ramp Foundations',
        focus: '1-on-1 & Small Group Beginner Onboarding',
        coach: 'Coach Dani',
        tone: 'secondary',
      },
      {
        time: '12:00 PM',
        program: 'Daily CrossFit WOD',
        focus: 'Engine & Gymnastics · Scaled for all levels',
        coach: 'Coach Jordan',
        tone: 'primary',
      },
      {
        time: '05:30 PM',
        program: 'Daily CrossFit WOD',
        focus: 'Engine & Gymnastics · Scaled for all levels',
        coach: 'Coach Sam',
        tone: 'primary',
      },
    ],
  },
  {
    key: 'sat',
    label: 'Saturday',
    classes: [
      {
        time: '08:30 AM',
        program: 'Community Partner WOD',
        focus: 'Team Conditioning · Free for Austin Friends',
        coach: 'All Coaches',
        tone: 'primary',
      },
      {
        time: '10:00 AM',
        program: 'Olympic Lifting Club',
        focus: 'Barbell Technique & Heavy Singles',
        coach: 'Coach Sam',
        tone: 'secondary',
      },
      {
        time: '11:15 AM',
        program: 'Open Gym',
        focus: 'Accessory Work & Mobility',
        coach: 'Self-Guided',
        tone: 'primary',
      },
    ],
  },
];

export const EXPERIENCE_TRACKS: ExperienceTrack[] = [
  'Brand new to CrossFit (On-Ramp)',
  'Some gym experience (Free Trial WOD)',
  'Experienced CrossFitter / Drop-In',
];
