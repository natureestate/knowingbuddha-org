import {
  Search,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Download,
  Share2,
  Mail,
  Globe,
  Flower2,
  Quote,
  Heart,
  Handshake,
  ScanEye,
  Wind,
  ArmchairIcon,
  Link as LinkIcon,
  Snowflake,
  Footprints,
  Brain,
  HeartCrack,
  Stethoscope,
  PersonStanding,
  Ban,
  PenTool,
  ArrowDown,
  BadgeCheck,
  Landmark,
  Video,
  Camera,
  AtSign,
  type LucideProps,
} from "lucide-react";
import type { ComponentType } from "react";

const iconMap: Record<string, ComponentType<LucideProps>> = {
  search: Search,
  arrow_forward: ArrowRight,
  arrow_right_alt: ArrowRight,
  north_east: ArrowUpRight,
  expand_more: ChevronDown,
  download: Download,
  share: Share2,
  mail: Mail,
  public: Globe,
  spa: Flower2,
  format_quote: Quote,
  favorite: Heart,
  handshake: Handshake,
  volunteer_activism: Heart,
  visibility: ScanEye,
  air: Wind,
  airline_seat_recline_extra: ArmchairIcon,
  link: LinkIcon,
  ac_unit: Snowflake,
  directions_walk: Footprints,
  psychology: Brain,
  heart_broken: HeartCrack,
  medical_services: Stethoscope,
  elderly: PersonStanding,
  self_improvement: PersonStanding,
  block: Ban,
  ink_pen: PenTool,
  south: ArrowDown,
  verified: BadgeCheck,
  temple_buddhist: Landmark,
  read_more: ArrowRight,
  video_library: Video,
  photo_camera: Camera,
  alternate_email: AtSign,
};

interface IconProps {
  name: string;
  className?: string;
  filled?: boolean;
}

export function Icon({ name, className = "" }: IconProps) {
  const LucideIcon = iconMap[name];
  if (!LucideIcon) {
    return null;
  }
  return <LucideIcon className={className} />;
}
