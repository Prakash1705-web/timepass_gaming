
import { useState } from "react";
import {
  Bell,
  Mail,
  Video,
  Users,
  CreditCard,
  Smartphone,
  Save,
  RotateCcw,
  CheckCircle2,
} from "lucide-react";
import { motion } from "framer-motion";
import { useToast } from "../../components/Toaster";

interface NotificationItem {
  id: string;
  label: string;
  description: string;
  enabled: boolean;
}

interface NotificationGroup {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  items: NotificationItem[];
}

const initialGroups: NotificationGroup[] = [

  {
    id: "content",
    title: "Content Notifications",
    description: "Stay informed about your video and content activity.",
    icon: Video,
    items: [
      {
        id: "video_published",
        label: "Video Published",
        description: "Get notified when your video is successfully published.",
        enabled: true,
      },
      {
        id: "upload_completed",
        label: "Upload Completed",
        description: "Receive confirmation when video uploads are completed.",
        enabled: true,
      },
      {
        id: "processing_failed",
        label: "Processing Failed",
        description: "Get notified if video processing encounters an error.",
        enabled: true,
      },
    ],
  },
  {
    id: "audience",
    title: "Audience Notifications",
    description: "Track your audience engagement and channel activity.",
    icon: Users,
    items: [
      {
        id: "new_subscribers",
        label: "New Subscribers",
        description: "Get notified about new channel subscribers.",
        enabled: false,
      },
      {
        id: "new_comments",
        label: "New Comments",
        description: "Receive alerts when viewers comment on your videos.",
        enabled: true,
      },
      {
        id: "engagement_updates",
        label: "Engagement Updates",
        description: "Updates about likes, shares and video engagement.",
        enabled: true,
      },
    ],
  },
  {
    id: "team",
    title: "Team Notifications",
    description: "Manage alerts related to your team members.",
    icon: Users,
    items: [
      {
        id: "member_added",
        label: "New Team Member",
        description: "Get notified when a member joins your team.",
        enabled: true,
      },
      {
        id: "role_changed",
        label: "Role Changes",
        description: "Receive alerts when team permissions are updated.",
        enabled: true,
      },
      {
        id: "invitation_accepted",
        label: "Invitation Accepted",
        description: "Know when an invited member accepts your invitation.",
        enabled: false,
      },
    ],
  },
  {
    id: "billing",
    title: "Billing Notifications",
    description: "Stay updated on your subscription and payments.",
    icon: CreditCard,
    items: [
      {
        id: "subscription_renewal",
        label: "Subscription Renewal",
        description: "Get reminders before your subscription renews.",
        enabled: true,
      },
      {
        id: "payment_success",
        label: "Payment Successful",
        description: "Receive confirmation for successful payments.",
        enabled: true,
      },
      {
        id: "payment_failed",
        label: "Payment Failed",
        description: "Get notified when a payment needs attention.",
        enabled: true,
      },
    ],
  },
  {
    id: "push",
    title: "Push Notifications",
    description: "Control browser and device notifications.",
    icon: Smartphone,
    items: [
      {
        id: "browser_push",
        label: "Browser Notifications",
        description: "Receive real-time notifications on your device.",
        enabled: false,
      },
    ],
  },
];

export default function Notifications() {
  const [groups, setGroups] = useState(initialGroups);
  const [saved, setSaved] = useState(false);
  const { showToast } = useToast();
  const allEnabled = groups.every((group) =>
    group.items.every((item) => item.enabled)
  );


const toggleNotification = (
  groupId: string,
  itemId: string
) => {
  const selectedGroup = groups.find(
    (group) => group.id === groupId
  );

  const selectedItem = selectedGroup?.items.find(
    (item) => item.id === itemId
  );

  if (!selectedItem) return;

  const nextValue = !selectedItem.enabled;

  setGroups((previous) =>
    previous.map((group) =>
      group.id === groupId
        ? {
            ...group,
            items: group.items.map((item) =>
              item.id === itemId
                ? { ...item, enabled: nextValue }
                : item
            ),
          }
        : group
    )
  );

  setSaved(false);

  showToast(
    `${selectedItem.label} notification ${
      nextValue ? "enabled" : "disabled"
    }.`,
    "success",
    nextValue ? "Notification Enabled" : "Notification Disabled"
  );
};

const toggleAll = () => {
  const nextValue = !allEnabled;

  setGroups((previous) =>
    previous.map((group) => ({
      ...group,
      items: group.items.map((item) => ({
        ...item,
        enabled: nextValue,
      })),
    }))
  );

  setSaved(false);

  showToast(
    nextValue
      ? "All notification preferences have been enabled."
      : "All notification preferences have been disabled.",
    "success",
    nextValue ? "All Enabled" : "All Disabled"
  );
};

const handleReset = () => {
  setGroups(
    initialGroups.map((group) => ({
      ...group,
      items: group.items.map((item) => ({ ...item })),
    }))
  );

  setSaved(false);

  showToast(
    "Your notification preferences have been restored to their default settings.",
    "info",
    "Preferences Reset"
  );
};

const handleSave = () => {
  // Frontend demo: preferences are currently held in React state.
  console.log("Notification preferences:", groups);

  setSaved(true);

  showToast(
    "Your notification preferences have been saved for this session.",
    "success",
    "Preferences Saved"
  );
};



  return (
    <motion.div>
    <div className="space-y-6 text-white">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold">
            Notification Preferences
          </h2>
          <p className="mt-1 text-sm text-gray-400">
            Manage how and when you receive notifications.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={toggleAll}
            className="rounded-lg border border-white/10 px-4 py-2.5 text-sm text-gray-300 transition hover:bg-white/5"
          >
            {allEnabled ? "Disable All" : "Enable All"}
          </button>

          <button
            onClick={handleReset}
            className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2.5 text-sm text-gray-300 transition hover:bg-white/5"
          >
            <RotateCcw size={15} />
            Reset
          </button>
        </div>
      </div>

      {/* Notification Groups */}
      <div className="space-y-5">
        {groups.map((group) => {
          const Icon = group.icon;

          return (
            <section
              key={group.id}
              className="rounded-xl border border-white/10 bg-[#191A20] p-5 sm:p-6"
            >
              <div className="mb-5 flex items-start gap-3">
                <div className="rounded-lg bg-orange-500/10 p-2.5">
                  <Icon size={20} className="text-orange-400" />
                </div>

                <div>
                  <h3 className="font-semibold">{group.title}</h3>
                  <p className="mt-1 text-sm text-gray-400">
                    {group.description}
                  </p>
                </div>
              </div>

              <div className="divide-y divide-white/5">
                {group.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between gap-4 py-4"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-gray-200">
                        {item.label}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-gray-400">
                        {item.description}
                      </p>
                    </div>

                    <button
                      type="button"
                      role="switch"
                      aria-checked={item.enabled}
                      aria-label={item.label}
                      onClick={() =>
                        toggleNotification(group.id, item.id)
                      }
                      className={`relative h-6 w-11 shrink-0 rounded-full transition-colors duration-200 ${
                        item.enabled
                          ? "bg-orange-500"
                          : "bg-gray-600"
                      }`}
                    >
                      <span
                        className={`absolute left-1 top-1 h-4 w-4 rounded-full bg-white shadow transition-transform duration-200 ${
                          item.enabled ? "translate-x-5" : "translate-x-0"
                        }`}
                      />
                    </button>
                  </div>
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {/* Save Actions */}
      <div className="flex flex-col gap-3 border-t border-white/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="text-xs text-gray-400">
          Changes are applied after saving your preferences.
        </div>

        <button
          onClick={handleSave}
          className="flex items-center justify-center gap-2 rounded-lg bg-orange-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
        >
          {saved ? (
            <>
              <CheckCircle2 size={17} />
              Preferences Saved
            </>
          ) : (
            <>
              <Save size={17} />
              Save Preferences
            </>
          )}
        </button>
      </div>

      {saved && (
        <div
          role="status"
          className="rounded-lg border border-green-500/20 bg-green-500/10 px-4 py-3 text-sm text-green-400"
        >
          Notification preferences saved successfully.
        </div>
      )}
    </div>
    </motion.div>
  );
}
