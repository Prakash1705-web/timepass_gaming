
import { motion } from "framer-motion";
import {
  Rocket,
  Clock,
  Sparkles,
  ArrowRight,
  Video,
  BarChart3,
  Users,
  CalendarDays,
  Palette,
  Globe,
  Settings,
} from "lucide-react";
import { useLocation } from "react-router-dom";

const moduleDetails: Record<
  string,
  {
    title: string;
    description: string;
    features: string[];
    icon: React.ElementType;
  }
> = {
  "/playlists": {
    title: "Playlist Management",
    description:
      "Organize your gaming videos into collections and make it easier for viewers to discover related content.",
    features: [
      "Create and manage playlists",
      "Add and remove videos",
      "Customize playlist thumbnails",
      "Reorder playlist videos",
      "Display playlists on your public website",
    ],
    icon: Video,
  },

  "/analytics": {
    title: "Analytics & Reports",
    description:
      "Understand your gaming website performance through meaningful insights and content engagement metrics.",
    features: [
      "Total video views and engagement",
      "Audience growth tracking",
      "Popular video performance",
      "Content performance reports",
      "Date-based analytics filters",
    ],
    icon: BarChart3,
  },

  "/team": {
    title: "Team Management",
    description:
      "Manage your team members and control access to your creator administration portal.",
    features: [
      "Invite team members",
      "Assign user roles",
      "Manage permissions",
      "Track team activity",
      "Remove or deactivate members",
    ],
    icon: Users,
  },

  "/calendar": {
    title: "Content Calendar",
    description:
      "Plan your upcoming gaming content and organize your video publishing schedule.",
    features: [
      "Monthly and weekly calendar views",
      "Schedule video publications",
      "Manage upcoming content",
      "Track publishing status",
      "Reschedule planned videos",
    ],
    icon: CalendarDays,
  },

  "/branding": {
    title: "Brand Customization",
    description:
      "Customize your gaming website appearance to match your channel identity and branding.",
    features: [
      "Upload website logo",
      "Customize brand colors",
      "Update website banners",
      "Manage social media links",
      "Customize landing page appearance",
    ],
    icon: Palette,
  },

  "/website": {
    title: "Website Management",
    description:
      "Manage the public-facing gaming website and customize how visitors experience your content.",
    features: [
      "Manage website sections",
      "Customize homepage content",
      "Configure navigation menus",
      "Manage website visibility",
      "Preview website changes",
    ],
    icon: Globe,
  },

  "/settings": {
    title: "Platform Settings",
    description:
      "Configure your account and manage your creator portal preferences.",
    features: [
      "Account information",
      "General preferences",
      "Notification settings",
      "Security configuration",
    ],
    icon: Settings,
  },
};

export default function ComingSoon() {
  const location = useLocation();

  const currentModule =
    moduleDetails[location.pathname] ?? {
      title: "New Module",
      description:
        "We're preparing new tools to improve your gaming content management experience.",
      features: [
        "Improved content management",
        "Enhanced user experience",
        "Advanced customization",
        "More control over your website",
      ],
      icon: Sparkles,
    };

  const Icon = currentModule.icon;

  return (
    <div className="min-h-[75vh] flex items-center justify-center p-4 sm:p-6">

      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-3xl overflow-hidden rounded-2xl border border-white/10 bg-[#191A20] shadow-2xl"
      >
        {/* Top Section */}
        <div className="relative overflow-hidden border-b border-white/10 bg-gradient-to-br from-orange-500/10 via-red-500/5 to-transparent p-8 text-center sm:p-12">

          <div className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-orange-500/10 blur-3xl" />

          <div className="relative mx-auto mb-6 grid size-20 place-items-center rounded-2xl border border-orange-500/20 bg-orange-500/10">
            <Icon size={38} className="text-orange-400" />
          </div>

          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/10 px-4 py-2 text-xs font-medium text-orange-400">
            <Clock size={14} />
            Under Development
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {currentModule.title}
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-gray-400">
            {currentModule.description}
          </p>

        </div>

        {/* Features Section */}
        <div className="p-6 sm:p-8">

          <div className="mb-5 flex items-center gap-2">
            <Sparkles size={18} className="text-orange-400" />
            <h2 className="font-semibold text-white">
              What's coming?
            </h2>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {currentModule.features.map((feature, index) => (
              <motion.div
                key={feature}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  delay: index * 0.08,
                  duration: 0.3,
                }}
                className="flex items-start gap-3 rounded-xl border border-white/5 bg-[#22252D] p-4"
              >
                <div className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-orange-500/10">
                  <ArrowRight size={13} className="text-orange-400" />
                </div>

                <p className="text-sm leading-5 text-gray-300">
                  {feature}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Bottom Section */}
          <div className="mt-8 flex flex-col items-center gap-3 rounded-xl border border-white/5 bg-[#22252D] p-5 text-center sm:flex-row sm:text-left">

            <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-orange-500/10">
              <Rocket size={22} className="text-orange-400" />
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white">
                We're building something better.
              </h3>
              <p className="mt-1 text-xs leading-5 text-gray-400">
                This module is part of the PRO GAMER development roadmap.
                More functionality will be available in a future release.
              </p>
            </div>

          </div>

        </div>
      </motion.div>
    </div>
  );
}
