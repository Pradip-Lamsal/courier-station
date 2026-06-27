import {
  Wallet,
  Zap,
  Truck,
  MapPin,
  FileText,
  Boxes,
  CalendarCheck,
  PackageCheck,
  Navigation,
  BadgeCheck,
  MessageCircle,
  type LucideIcon,
} from "lucide-react";
import type { IconName } from "@/types";

/** Resolves a serializable icon key from content modules to its Lucide component. */
export const iconMap: Record<IconName, LucideIcon> = {
  Wallet,
  Zap,
  Truck,
  MapPin,
  FileText,
  Boxes,
  CalendarCheck,
  PackageCheck,
  Navigation,
  BadgeCheck,
  MessageCircle,
};
