
import { useRef, useState } from "react";
import {
  Camera,
  UserRound,
  Mail,
  Phone,
  MapPin,
  Briefcase,
  CalendarDays,
  ShieldCheck,
  Save,
  RotateCcw,
  Pencil,
  Trash2,
} from "lucide-react";
import { useProfile } from "../../context/ProfileContext";
import { useToast } from "../../components/Toaster";

interface ProfileData {
  fullName: string;
  username: string;
  email: string;
  phone: string;
  location: string;
  role: string;
  bio: string;
}

const initialProfile: ProfileData = {
  fullName: "Alex Morgan",
  username: "alex_gamer",
  email: "alex@example.com",
  phone: "+91 98765 43210",
  location: "Chennai, India",
  role: "Channel Administrator",
  bio: "Gaming content creator and channel administrator.",
};

const Profile = () => {
  const [profile, setProfile] =
    useState<ProfileData>(initialProfile);

    const { showToast } = useToast();
  // const [avatar, setAvatar] = useState<string | null>(null);

  const { avatarUrl, setAvatarUrl } = useProfile();
  
  const [isEditing, setIsEditing] = useState(false);
  const [saved, setSaved] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    });
    setSaved(false);
  };

  const handleImageUpload = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select a valid image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image size should be less than 5MB.");
      return;
    }

    const imageUrl = URL.createObjectURL(file);
    setAvatarUrl(imageUrl);
  };

const handleSave = () => {
  setIsEditing(false);
  setSaved(true);

  showToast(
    "Your profile information has been updated.",
    "success",
    "Profile Updated"
  );
};

  const handleCancel = () => {
    setProfile(initialProfile);
    setIsEditing(false);
    setSaved(false);
  };

  const handleRemoveImage = () => {
    setAvatarUrl(null);
  };

  const inputClass =
    "w-full rounded-lg border border-white/10 bg-[#202127] px-4 py-3 text-sm text-white outline-none transition-all placeholder:text-gray-500 focus:border-orange-500 focus:ring-1 focus:ring-orange-500/30 disabled:cursor-not-allowed disabled:opacity-60";

  const labelClass =
    "mb-2 block text-sm font-medium text-gray-300";

  return (
    <div className="space-y-6 text-white">

      {/* Profile Heading */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold">
            My Profile
          </h2>
          <p className="mt-1 text-sm text-gray-400">
            Manage your personal information and account details.
          </p>
        </div>

        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className="flex items-center justify-center gap-2 rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600"
          >
            <Pencil size={16} />
            Edit Profile
          </button>
        ) : (
          <div className="flex gap-2">
            <button
              onClick={handleCancel}
              className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2.5 text-sm text-gray-300 transition hover:bg-white/5"
            >
              <RotateCcw size={15} />
              Cancel
            </button>

            <button
              onClick={handleSave}
              className="flex items-center gap-2 rounded-lg bg-orange-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600"
            >
              <Save size={16} />
              Save Changes
            </button>
          </div>
        )}
      </div>

      {/* Main Profile Layout */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">

        {/* Left Profile Card */}
        <div className="rounded-xl border border-white/10 bg-[#191A20] p-6">
          <div className="flex flex-col items-center text-center">

            {/* Profile Image */}
            <div className="group relative">
              <div className="flex h-28 w-28 items-center justify-center overflow-hidden rounded-full border-4 border-orange-500/30 bg-[#292C35]">
                {avatarUrl ? (
                    <img
                      src={avatarUrl}
                      alt="Profile"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <UserRound size={48} className="text-gray-400" />
                  )}
              </div>

              {isEditing && (
                <>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="absolute bottom-0 right-0 rounded-full bg-orange-500 p-2.5 text-white shadow-lg transition hover:bg-orange-600"
                    aria-label="Upload profile picture"
                  >
                    <Camera size={16} />
                  </button>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleImageUpload}
                  />
                </>
              )}
            </div>

            <h3 className="mt-4 text-lg font-semibold">
              {profile.fullName}
            </h3>

            <p className="mt-1 text-sm text-gray-400">
              @{profile.username}
            </p>

            <span className="mt-3 rounded-full border border-orange-500/20 bg-orange-500/10 px-3 py-1 text-xs font-medium text-orange-400">
              {profile.role}
            </span>

            {isEditing && avatarUrl && (
              <button
                onClick={handleRemoveImage}
                className="mt-4 flex items-center gap-2 text-xs text-red-400 hover:text-red-300"
              >
                <Trash2 size={14} />
                Remove photo
              </button>
            )}
          </div>

          <div className="my-6 border-t border-white/10" />

          <div className="space-y-4">
            <div className="flex items-center gap-3 text-sm">
              <Mail size={17} className="text-orange-400" />
              <span className="break-all text-gray-300">
                {profile.email}
              </span>
            </div>

            <div className="flex items-center gap-3 text-sm">
              <MapPin size={17} className="text-orange-400" />
              <span className="text-gray-300">
                {profile.location}
              </span>
            </div>

            <div className="flex items-center gap-3 text-sm">
              <Briefcase size={17} className="text-orange-400" />
              <span className="text-gray-300">
                {profile.role}
              </span>
            </div>

            <div className="flex items-center gap-3 text-sm">
              <CalendarDays size={17} className="text-orange-400" />
              <span className="text-gray-300">
                Member since November 2026
              </span>
            </div>
          </div>
        </div>

        {/* Right Profile Details */}
        <div className="space-y-6 xl:col-span-2">

          {/* Personal Information */}
          <div className="rounded-xl border border-white/10 bg-[#191A20] p-6">
            <div className="mb-6">
              <h3 className="font-semibold">
                Personal Information
              </h3>
              <p className="mt-1 text-sm text-gray-400">
                Update your personal account information.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

              <div>
                <label className={labelClass}>Full Name</label>
                <input
                  name="fullName"
                  value={profile.fullName}
                  onChange={handleChange}
                  disabled={!isEditing}
                  className={inputClass}
                  placeholder="Enter your full name"
                />
              </div>

              <div>
                <label className={labelClass}>Username</label>
                <input
                  name="username"
                  value={profile.username}
                  onChange={handleChange}
                  disabled={!isEditing}
                  className={inputClass}
                  placeholder="Enter username"
                />
              </div>

              <div>
                <label className={labelClass}>Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={profile.email}
                  onChange={handleChange}
                  disabled={!isEditing}
                  className={inputClass}
                  placeholder="Enter email"
                />
              </div>

              <div>
                <label className={labelClass}>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={profile.phone}
                  onChange={handleChange}
                  disabled={!isEditing}
                  className={inputClass}
                  placeholder="Enter phone number"
                />
              </div>

              <div>
                <label className={labelClass}>Location</label>
                <input
                  name="location"
                  value={profile.location}
                  onChange={handleChange}
                  disabled={!isEditing}
                  className={inputClass}
                  placeholder="Enter location"
                />
              </div>

              <div>
                <label className={labelClass}>Role</label>
                <input
                  value={profile.role}
                  disabled
                  className={inputClass}
                />
              </div>

            </div>

            <div className="mt-5">
              <label className={labelClass}>About Me</label>
              <textarea
                name="bio"
                value={profile.bio}
                onChange={handleChange}
                disabled={!isEditing}
                rows={4}
                className={`${inputClass} resize-none`}
                placeholder="Write something about yourself..."
              />
            </div>
          </div>

          {/* Account Information */}
          <div className="rounded-xl border border-white/10 bg-[#191A20] p-6">
            <div className="mb-5 flex items-center gap-3">
              <div className="rounded-lg bg-green-500/10 p-2">
                <ShieldCheck
                  size={20}
                  className="text-green-400"
                />
              </div>

              <div>
                <h3 className="font-semibold">
                  Account Information
                </h3>
                <p className="text-xs text-gray-400">
                  Your account status and access details.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-lg bg-[#22252D] p-4">
                <p className="text-xs text-gray-400">
                  Account Status
                </p>
                <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-green-400">
                  <span className="h-2 w-2 rounded-full bg-green-400" />
                  Active
                </p>
              </div>

              <div className="rounded-lg bg-[#22252D] p-4">
                <p className="text-xs text-gray-400">
                  Account Type
                </p>
                <p className="mt-2 text-sm font-semibold">
                  Channel Administrator
                </p>
              </div>
            </div>
          </div>

          {saved && (
            <div
              role="status"
              className="rounded-lg border border-green-500/20 bg-green-500/10 px-4 py-3 text-sm text-green-400"
            >
              Profile changes saved locally. Connect the save
              handler to your backend to persist them.
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default Profile;
