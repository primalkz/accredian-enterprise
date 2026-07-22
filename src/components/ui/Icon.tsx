import {
  Award,
  BarChart3,
  BookOpen,
  Boxes,
  Briefcase,
  CalendarClock,
  ClipboardList,
  Globe,
  GraduationCap,
  Landmark,
  LayoutGrid,
  Lightbulb,
  MonitorCheck,
  MonitorSmartphone,
  Presentation,
  Puzzle,
  Rocket,
  SearchCheck,
  Settings,
  Sparkles,
  TrendingUp,
  UserCheck,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  Award,
  BarChart3,
  BookOpen,
  Boxes,
  Briefcase,
  CalendarClock,
  ClipboardList,
  Globe,
  GraduationCap,
  Landmark,
  LayoutGrid,
  Lightbulb,
  MonitorCheck,
  MonitorSmartphone,
  Presentation,
  Puzzle,
  Rocket,
  SearchCheck,
  Settings,
  Sparkles,
  TrendingUp,
  UserCheck,
  Users,
  Wrench,
};

type IconProps = {
  name: string;
  className?: string;
  strokeWidth?: number;
};

/** Renders a lucide icon by name so content data can stay serializable. */
export default function Icon({ name, className, strokeWidth = 2 }: IconProps) {
  const Component = ICONS[name] ?? Sparkles;
  return <Component className={className} strokeWidth={strokeWidth} aria-hidden />;
}
