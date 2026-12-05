import { Globe, Instagram, MapPin } from 'lucide-react';

export const socialLinks = [
  {
    id: 'google-review',
    kicker: 'Google Reviews',
    title: 'Share Your Experience',
    description:
      'Have you visited Buckeez? Share your valuable feedback and help others discover us.',
    buttonLabel: 'Write a Review',
    url: 'https://share.google/XUGQcaU6vmdl7FKIC',
    icon: MapPin,
    headerBandClass: 'bg-gradient-to-br from-[#FFF8E8] to-[#FEF0CE]',
    iconRingClass: 'bg-white text-[#A16B12] ring-2 ring-[#F4DEAA]',
    hoverCardClass: 'hover:border-[#D9A74A]/70',
  },
  {
    id: 'official-website',
    kicker: 'Official Site',
    title: 'Explore Our Website',
    description:
      'Discover our signature crispy fried chicken, burgers, loaded fries, and franchise opportunities.',
    buttonLabel: 'Visit Website',
    url: 'https://www.buckeezfried.com/',
    icon: Globe,
    headerBandClass: 'bg-gradient-to-br from-[#F4F6FA] to-[#EAEFF7]',
    iconRingClass: 'bg-white text-[#1E293B] ring-2 ring-[#DCE2EC]',
    hoverCardClass: 'hover:border-[#64748B]/60',
  },
  {
    id: 'instagram',
    kicker: '@buckeez.in',
    title: 'Follow Us on Instagram',
    description:
      'Catch sizzling kitchen reels, fresh menu drops, combo specials, and latest store updates.',
    buttonLabel: 'Visit Instagram',
    url: 'https://www.instagram.com/buckeez.in?fqnt=eTMzZDJhdHZwNHRy',
    icon: Instagram,
    headerBandClass: 'bg-gradient-to-br from-[#FFF1F3] to-[#FFE2E7]',
    iconRingClass: 'bg-white text-[#C71620] ring-2 ring-[#FFD4DC]',
    hoverCardClass: 'hover:border-[#C71620]/55',
  },
];
