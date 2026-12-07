import {
  Accessibility,
  Activity,
  Award,
  BadgeCheck,
  Bell,
  BookOpen,
  Bot,
  Brain,
  Briefcase,
  Building2,
  CalendarDays,
  Camera,
  Car,
  ChartBar,
  ChartLine,
  ChartPie,
  Cloud,
  CodeXml,
  Compass,
  CreditCard,
  Cpu,
  Database,
  Dumbbell,
  Factory,
  Feather,
  FileSearch,
  FileText,
  Film,
  FlaskConical,
  Flag,
  Funnel,
  Gauge,
  Gem,
  Globe,
  GraduationCap,
  Handshake,
  Headphones,
  Heart,
  House,
  Image,
  KeyRound,
  Landmark,
  Layers,
  LayoutTemplate,
  Leaf,
  Lightbulb,
  Link2,
  ListChecks,
  Lock,
  Mail,
  MapPin,
  Maximize2,
  Megaphone,
  MessageCircle,
  MessageSquare,
  Mic,
  MonitorSmartphone,
  MousePointerClick,
  Newspaper,
  Package,
  Palette,
  PenLine,
  PenTool,
  PencilLine,
  Plane,
  Play,
  Podcast,
  Puzzle,
  Quote,
  Repeat2,
  Rocket,
  Route,
  Scale,
  ScanSearch,
  Scissors,
  Search,
  Send,
  Settings2,
  ShieldCheck,
  ShoppingBag,
  ShoppingCart,
  Smartphone,
  Sparkles,
  Split,
  Star,
  Stethoscope,
  Store,
  Target,
  Telescope,
  TrendingUp,
  Truck,
  Users,
  UtensilsCrossed,
  Video,
  Wallet,
  WandSparkles,
  Workflow,
  Zap,
} from 'lucide-react'

const iconMap = {
  accessibility: Accessibility,
  activity: Activity,
  award: Award,
  bag: ShoppingBag,
  bell: Bell,
  book: BookOpen,
  bot: Bot,
  brain: Brain,
  briefcase: Briefcase,
  building: Building2,
  calendar: CalendarDays,
  camera: Camera,
  car: Car,
  cart: ShoppingCart,
  chart: ChartBar,
  chat: MessageCircle,
  check: BadgeCheck,
  cloud: Cloud,
  code: CodeXml,
  compass: Compass,
  cpu: Cpu,
  'credit-card': CreditCard,
  cursor: MousePointerClick,
  database: Database,
  dumbbell: Dumbbell,
  edit: PencilLine,
  factory: Factory,
  feather: Feather,
  'file-search': FileSearch,
  'file-text': FileText,
  film: Film,
  filter: Funnel,
  flag: Flag,
  flask: FlaskConical,
  gauge: Gauge,
  gem: Gem,
  globe: Globe,
  graduation: GraduationCap,
  handshake: Handshake,
  headphones: Headphones,
  heart: Heart,
  home: House,
  image: Image,
  key: KeyRound,
  landmark: Landmark,
  layers: Layers,
  layout: LayoutTemplate,
  leaf: Leaf,
  lightbulb: Lightbulb,
  'line-chart': ChartLine,
  link: Link2,
  list: ListChecks,
  lock: Lock,
  mail: Mail,
  'map-pin': MapPin,
  maximize: Maximize2,
  megaphone: Megaphone,
  message: MessageSquare,
  mic: Mic,
  monitor: MonitorSmartphone,
  newspaper: Newspaper,
  package: Package,
  palette: Palette,
  pen: PenLine,
  'pen-tool': PenTool,
  phone: Smartphone,
  'pie-chart': ChartPie,
  plane: Plane,
  play: Play,
  podcast: Podcast,
  puzzle: Puzzle,
  quote: Quote,
  repeat: Repeat2,
  rocket: Rocket,
  route: Route,
  scale: Scale,
  scan: ScanSearch,
  scissors: Scissors,
  search: Search,
  send: Send,
  settings: Settings2,
  shield: ShieldCheck,
  sparkles: Sparkles,
  split: Split,
  star: Star,
  stethoscope: Stethoscope,
  store: Store,
  target: Target,
  telescope: Telescope,
  trending: TrendingUp,
  truck: Truck,
  users: Users,
  utensils: UtensilsCrossed,
  video: Video,
  wallet: Wallet,
  wand: WandSparkles,
  workflow: Workflow,
  zap: Zap,
}

/**
 * ServiceIcon - Icon component with optional color tint and hover support
 * Usage: <ServiceIcon name="search" className="h-5 w-5" />
 * Tinted: <ServiceIcon name="search" className="text-brand-600" />
 * Hover: <ServiceIcon name="search" className="h-5 w-5 hover:text-brand-700 transition-colors" />
 */
export default function ServiceIcon({ name, className = 'h-5 w-5', strokeWidth = 1.7, color, style, ...rest }) {
  const Icon = iconMap[name] || Sparkles
  return (
    <Icon
      className={color ? `${className} ${color}` : className}
      strokeWidth={strokeWidth}
      aria-hidden="true"
      focusable="false"
      style={style}
      {...rest}
    />
  )
}

/**
 * IconHover - wrapper for icon hover glow effect
 * Usage: <IconHover><ServiceIcon name="search" /></IconHover>
 */
export function IconHover({ children, className = '', ...props }) {
  return (
    <span className={`inline-block transition-shadow duration-200 hover:shadow-glow ${className}`} {...props}>
      {children}
    </span>
  )
}

/**
 * GlowRing - adds a subtle glow ring around icons
 * Usage: <GlowRing><ServiceIcon name="search" /></GlowRing>
 */
export function GlowRing({ children, className = '', ...props }) {
  return (
    <span className={`inline-block ring-2 ring-brand-500/20 ring-offset-2 ${className}`} {...props}>
      {children}
    </span>
  )
}

