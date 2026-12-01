import Link from "next/link";
import {
  House,
  FileText,
  Clock3,
  UserRound,
} from "lucide-react";

interface BottomNavigationProps {
  active?: "beranda" | "polis" | "transaksi" | "profil";
}

const navigationItems = [
  {
    label: "Beranda",
    href: "/",
    key: "beranda",
    icon: House,
  },
  {
    label: "Klaim Polis",
    href: "/klaim/status",
    key: "polis",
    icon: FileText,
  },
  {
    label: "Transaksi",
    href: "/transaksi",
    key: "transaksi",
    icon: Clock3,
  },
  {
    label: "Profil",
    href: "/profil",
    key: "profil",
    icon: UserRound,
  },
] as const;

export default function BottomNavigation({
  active = "beranda",
}: BottomNavigationProps) {
  return (
    <nav className="bottom-nav">
      {navigationItems.map((item) => {
        const Icon = item.icon;
        const isActive = active === item.key;

        return (
          <Link
            key={item.key}
            href={item.href}
            className={`nav-item ${isActive ? "active" : ""}`}
          >
            <Icon size={21} strokeWidth={isActive ? 2.5 : 2} />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
}