import {
  BookOpen,
  ChessKnight,
  Globe,
  ShieldCheck,
  ShoppingBag,
  TrainFront,
  Trophy,
  Users,
  type LucideIcon,
} from 'lucide-react';

export interface Role {
  title: string;
  org: string;
  place: string;
  dates: string;
  icon: LucideIcon;
  points: string[];
}

// Most recent first (by end date, as on the resume). Keep in step with the PDF.
export const experience: Role[] = [
  {
    title: 'Junior Software Developer',
    org: 'Transport for NSW',
    place: 'Parramatta',
    dates: 'Oct 2026 – Present',
    icon: TrainFront,
    points: [
      'Contributing to the rebuild of the Opal Travel app, the official public transport app for NSW.',
      'Working in a cross-functional Agile team, delivering changes through Git pull requests.',
    ],
  },
  {
    title: 'Associate Technology Specialist',
    org: 'C4i Solutions',
    place: 'Jamisontown',
    dates: 'Apr 2026 – Oct 2026',
    icon: ShieldCheck,
    points: [
      'PowerShell automation, backed by automated tests, for Windows imaging, hardening, provisioning and updates across Defence client environments.',
      'Built the frontend of the company’s new website in React.',
      'Delivered a SharePoint and Graph API asset tracking application in C#.',
    ],
  },
  {
    title: 'Chess Instructor',
    org: 'Trainstein Chess College',
    place: 'Chatswood',
    dates: 'Feb 2022 – Oct 2026',
    icon: ChessKnight,
    points: [
      'Developed structured lesson plans for students across all skill levels.',
      'Tracked student progress and adapted teaching to suit.',
    ],
  },
  {
    title: 'Trainee Web Developer',
    org: 'Amity IT',
    place: 'Penrith',
    dates: 'Apr 2025 – Apr 2026',
    icon: Globe,
    points: [
      'Built and maintained WordPress sites and plugins for clients, including an ad click fraud detection system.',
      'Built SEO reports with GA4 and Semrush, and licensing servers in PHP.',
      'Created an AI content generator plugin using Google Gemini.',
    ],
  },
  {
    title: 'Retail Team Member',
    org: 'JB Hi-Fi',
    place: 'Penrith',
    dates: 'Nov 2022 – Jun 2025',
    icon: ShoppingBag,
    points: [
      'Managed inventory and stocking.',
      'Solved customer problems and gave technical product support.',
    ],
  },
  {
    title: 'School Tutor',
    org: 'Tutor Doctor',
    place: 'Penrith',
    dates: 'Jan 2021 – Feb 2025',
    icon: BookOpen,
    points: [
      'Taught Mathematics, English and Science from Year 3 to Year 12.',
      'Adapted teaching for students with learning differences, including dyslexia and ADHD.',
    ],
  },
];

export const leadership: Role[] = [
  {
    title: 'Youth Leader',
    org: 'Grace West Anglican Church',
    place: '',
    dates: 'Apr 2021 – Present',
    icon: Users,
    points: [
      'Manage group finances, resource allocation and social media.',
      'Deliver preaching and lead bible studies.',
    ],
  },
  {
    title: 'President',
    org: 'UNSW Chess Club',
    place: '',
    dates: 'Nov 2021 – Nov 2022',
    icon: Trophy,
    points: [
      'Designed new club branding and coordinated inter-university competitions.',
      'Organised regular club events and strategic planning.',
    ],
  },
];
