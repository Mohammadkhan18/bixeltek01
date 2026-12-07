import {
  Compass, LayoutTemplate, Smartphone, Server, Plug, Rocket, Repeat, Users, ShoppingCart, RefreshCw, FlaskConical,
  Globe, Search, Megaphone, Workflow, Apple, Play, ShieldCheck, Layers, Code2, MapPin, Phone, Mail, MessageCircle,
  Check, Star, Award, Clock, Lock, Sparkles, LayoutGrid, ShoppingBag, CalendarCheck, Truck, BriefcaseBusiness,
  GraduationCap, Store, AlertCircle, Target, MonitorSmartphone, Network, LifeBuoy, Handshake, ClipboardCheck, Palette,
  FileCheck, WifiOff, Utensils, Percent, Building2,
  type LucideIcon,
} from 'lucide-react'
import type { IconName } from '../data/types'

export const ICONS: Record<IconName, LucideIcon> = {
  compass: Compass, layout: LayoutTemplate, smartphone: Smartphone, server: Server, plug: Plug, rocket: Rocket,
  repeat: Repeat, users: Users, cart: ShoppingCart, refresh: RefreshCw, flask: FlaskConical, globe: Globe,
  search: Search, megaphone: Megaphone, workflow: Workflow, apple: Apple, play: Play, shield: ShieldCheck,
  layers: Layers, code: Code2, map: MapPin, phone: Phone, mail: Mail, message: MessageCircle, check: Check,
  star: Star, award: Award, clock: Clock, lock: Lock, sparkles: Sparkles,
  'grid-2x2': LayoutGrid, 'shopping-bag': ShoppingBag, 'calendar-check': CalendarCheck, truck: Truck,
  'briefcase-business': BriefcaseBusiness, 'graduation-cap': GraduationCap, store: Store,
  'alert-circle': AlertCircle, target: Target, 'flask-conical': FlaskConical, 'monitor-smartphone': MonitorSmartphone,
  network: Network, 'life-buoy': LifeBuoy, handshake: Handshake, 'code-2': Code2, 'refresh-cw': RefreshCw,
  'clipboard-check': ClipboardCheck, palette: Palette, 'message-circle': MessageCircle,
  'file-check': FileCheck, 'wifi-off': WifiOff, utensils: Utensils, percent: Percent, 'building-2': Building2,
}
