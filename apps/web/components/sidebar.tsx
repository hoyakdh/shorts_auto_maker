import Link from "next/link";
import {
  BadgeDollarSign,
  BookOpen,
  Captions,
  Clapperboard,
  Database,
  Home,
  Mic2,
  RadioTower,
  Settings,
  Upload,
  Users,
  Workflow,
} from "lucide-react";

const links = [
  { href: "/", label: "Dashboard", icon: Home },
  { href: "/channel-profiles", label: "Channel Profiles", icon: Users },
  { href: "/source-items", label: "Source Items", icon: Database },
  { href: "/content-items", label: "Content Items", icon: BookOpen },
  { href: "/script-studio", label: "Script Studio", icon: Captions },
  { href: "/tts-studio", label: "TTS Studio", icon: Mic2 },
  { href: "/video-studio", label: "Video Studio", icon: Clapperboard },
  { href: "/upload-manager", label: "Upload Manager", icon: Upload },
  { href: "/workflow-jobs", label: "Workflow Jobs", icon: Workflow },
  { href: "/usage-logs", label: "Usage Logs", icon: BadgeDollarSign },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function Sidebar() {
  return (
    <aside className="border-b border-line bg-panel px-4 py-4 lg:min-h-screen lg:border-b-0 lg:border-r">
      <Link href="/" className="mb-6 flex items-center gap-3 rounded-md px-2 py-2">
        <span className="flex h-10 w-10 items-center justify-center rounded-md bg-brand text-white">
          <RadioTower size={20} />
        </span>
        <span>
          <span className="block text-sm font-semibold">Preview Studio</span>
          <span className="block text-xs text-neutral-500">Shorts CMS</span>
        </span>
      </Link>
      <nav className="grid gap-1">
        {links.map((link) => {
          const Icon = link.icon;
          return (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-neutral-700 hover:bg-muted hover:text-ink"
            >
              <Icon size={17} />
              <span>{link.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
