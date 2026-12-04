import { Globe, Instagram, MapPin } from 'lucide-react';

export const socialLinks = [
  {
    id: 'google-review',
    title: 'Share Your Experience',
    description:
      'Have you visited Buckeez? Share your valuable feedback and help others discover us.',
    buttonLabel: 'Write a Review',
    url: 'https://share.google/XUGQcaU6vmdl7FKIC',
    icon: MapPin,
    accentStrip: 'bg-gradient-to-r from-[#D99B26] to-[#F5C563]',
    iconBoxClass: 'bg-[#FEF7E6] text-[#A16B12] ring-1 ring-[#F4DEAA]',
    watermarkClass: 'text-[#EFE0BD]',
    hoverCardClass: 'hover:bg-[#FFFDF9] hover:border-[#D9A74A]',
  },
  {
    id: 'official-website',
    title: 'Explore Our Website',
    description:
      'Discover our signature crispy fried chicken, burgers, loaded fries, and franchise opportunities.',
    buttonLabel: 'Visit Website',
    url: 'https://www.buckeezfried.com/',
    icon: Globe,
    accentStrip: 'bg-gradient-to-r from-[#141416] to-[#475569]',
    iconBoxClass: 'bg-[#F1F4F9] text-[#1E293B] ring-1 ring-[#DCE2EC]',
    watermarkClass: 'text-[#DCE2EC]',
    hoverCardClass: 'hover:bg-[#FAFBFD] hover:border-[#64748B]',
  },
  {
    id: 'instagram',
    title: 'Follow Us on Instagram',
    description:
      'Catch sizzling kitchen reels, fresh menu drops, combo specials, and latest store updates.',
    buttonLabel: 'Visit Instagram',
    url: 'https://www.instagram.com/buckeez.in?fqnt=eTMzZDJhdHZwNHRy',
    icon: Instagram,
    accentStrip: 'bg-gradient-to-r from-[#C71620] to-[#FB7185]',
    iconBoxClass: 'bg-[#FFF0F2] text-[#C71620] ring-1 ring-[#FFD6DC]',
    watermarkClass: 'text-[#F7D7DC]',
    hoverCardClass: 'hover:bg-[#FFFAFB] hover:border-[#C71620]/60',
  },
];
