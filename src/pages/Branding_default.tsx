
import { useEffect, useState } from "react";
import {
  Palette,
  Image,
  Type,
  Globe,
  Save,
  RotateCcw,
  Upload,
  Eye,
  Monitor,
  Smartphone,
  Check,
  LayoutTemplate,
} from "lucide-react";

type BrandingSettings = {
  siteName: string;
  tagline: string;
  logo: string;
  primaryColor: string;
  secondaryColor: string;
  backgroundColor: string;
  textColor: string;
  font: string;
  heroTitle: string;
  heroDescription: string;
  metaTitle: string;
  metaDescription: string;
};

const initialSettings: BrandingSettings = {
  siteName: "PRO GAMER",
  tagline: "Your Gaming Universe",
  logo: "",
  primaryColor: "#f97316",
  secondaryColor: "#7c3aed",
  backgroundColor: "#111214",
  textColor: "#ffffff",
  font: "Inter",
  heroTitle: "LEVEL UP YOUR GAMING EXPERIENCE",
  heroDescription:
    "Discover the latest gaming videos, gameplay highlights and exclusive content.",
  metaTitle: "PRO GAMER | Gaming Community",
  metaDescription: "Explore gaming videos and exclusive content.",
};

const sections = [
  { id: "identity", label: "Brand Identity", icon: Image },
  { id: "theme", label: "Theme & Colors", icon: Palette },
  { id: "typography", label: "Typography", icon: Type },
  { id: "homepage", label: "Homepage Content", icon: LayoutTemplate },
  { id: "seo", label: "Domain & SEO", icon: Globe },
];

export default function Branding() {
  const [settings, setSettings] =
    useState<BrandingSettings>(initialSettings);

  const [activeSection, setActiveSection] = useState("identity");
  const [previewMode, setPreviewMode] = useState<"desktop" | "mobile">(
    "desktop"
  );
  const [saved, setSaved] = useState(false);
  const [logoPreview, setLogoPreview] = useState("");

  useEffect(() => {
    return () => {
      if (logoPreview.startsWith("blob:")) {
        URL.revokeObjectURL(logoPreview);
      }
    };
  }, [logoPreview]);

  const updateSetting = <K extends keyof BrandingSettings>(
    key: K,
    value: BrandingSettings[K]
  ) => {
    setSettings((prev) => ({ ...prev, [key]: value }));
    setSaved(false);
  };

  const handleLogoUpload = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please upload a valid image file.");
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      alert("Please upload an image smaller than 2 MB.");
      return;
    }

    const previewUrl = URL.createObjectURL(file);

    setLogoPreview((previous) => {
      if (previous.startsWith("blob:")) {
        URL.revokeObjectURL(previous);
      }
      return previewUrl;
    });

    updateSetting("logo", previewUrl);
  };

  const handleReset = () => {
    setSettings(initialSettings);
    setLogoPreview("");
    setSaved(false);
  };

  const handleSave = () => {
    // Frontend demonstration only.
    // Replace with the branding API when backend is ready.
    setSaved(true);
  };

  const inputClass =
    "mt-2 w-full rounded-lg border border-white/10 bg-[#111214] px-4 py-3 text-sm text-white outline-none transition focus:border-orange-500";

  const labelClass = "text-sm font-medium text-gray-300";

  return (
    <div className="min-h-screen space-y-6 bg-[#111214] p-4 text-white md:p-6">

      {/* Header */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold">Branding & Customization</h1>
            <span className="rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1 text-xs text-orange-400">
              Website Settings
            </span>
          </div>
          <p className="mt-2 text-sm text-gray-400">
            Customize your public gaming website identity and appearance.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleReset}
            className="flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2.5 text-sm text-gray-300 hover:bg-white/5"
          >
            <RotateCcw size={16} />
            Reset
          </button>

          <button
            onClick={handleSave}
            className="flex items-center gap-2 rounded-lg bg-orange-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-orange-600"
          >
            {saved ? <Check size={16} /> : <Save size={16} />}
            {saved ? "Saved (Demo)" : "Save Changes"}
          </button>
        </div>
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[230px_minmax(0,1fr)]">

        {/* Sidebar */}
        <div className="h-fit rounded-xl border border-white/[0.07] bg-[#191a1d] p-3">
          <p className="px-3 py-2 text-xs font-semibold uppercase tracking-wider text-gray-500">
            Customization
          </p>

          <div className="space-y-1">
            {sections.map((section) => {
              const Icon = section.icon;
              const active = activeSection === section.id;

              return (
                <button
                  key={section.id}
                  onClick={() => setActiveSection(section.id)}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm transition ${
                    active
                      ? "bg-orange-500/10 text-orange-400"
                      : "text-gray-400 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon size={17} />
                  {section.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Settings Content */}
        <div className="space-y-5">

          {/* Brand Identity */}
          {activeSection === "identity" && (
            <div className="rounded-xl border border-white/[0.07] bg-[#191a1d] p-5 md:p-6">
              <h2 className="text-lg font-semibold">Brand Identity</h2>
              <p className="mt-1 text-sm text-gray-500">
                Manage your website name, logo and tagline.
              </p>

              <div className="mt-7">
                <label className={labelClass}>Website Logo</label>

                <div className="mt-3 flex flex-col gap-4 sm:flex-row sm:items-center">
                  <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-xl border border-dashed border-white/20 bg-[#111214]">
                    {logoPreview ? (
                      <img
                        src={logoPreview}
                        alt="Brand logo preview"
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <Image size={28} className="text-gray-500" />
                    )}
                  </div>

                  <div>
                    <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-white/10 px-4 py-2.5 text-sm hover:bg-white/5">
                      <Upload size={16} />
                      Upload Logo
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleLogoUpload}
                      />
                    </label>
                    <p className="mt-2 text-xs text-gray-500">
                      PNG, JPG or SVG. Maximum 2 MB.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-7 grid gap-5 md:grid-cols-2">
                <div>
                  <label className={labelClass}>Website Name</label>
                  <input
                    className={inputClass}
                    value={settings.siteName}
                    onChange={(e) =>
                      updateSetting("siteName", e.target.value)
                    }
                    placeholder="Enter website name"
                  />
                </div>

                <div>
                  <label className={labelClass}>Tagline</label>
                  <input
                    className={inputClass}
                    value={settings.tagline}
                    onChange={(e) =>
                      updateSetting("tagline", e.target.value)
                    }
                    placeholder="Enter your tagline"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Theme and Colors */}
          {activeSection === "theme" && (
            <div className="rounded-xl border border-white/[0.07] bg-[#191a1d] p-5 md:p-6">
              <h2 className="text-lg font-semibold">Theme & Colors</h2>
              <p className="mt-1 text-sm text-gray-500">
                Choose the colors that represent your gaming brand.
              </p>

              <div className="mt-7 grid gap-6 sm:grid-cols-2">
                {([
                  ["Primary Color", "primaryColor"],
                  ["Secondary Color", "secondaryColor"],
                  ["Background Color", "backgroundColor"],
                  ["Text Color", "textColor"],
                ] as const).map(([label, key]) => (
                  <div key={key}>
                    <label className={labelClass}>{label}</label>
                    <div className="mt-2 flex items-center gap-3 rounded-lg border border-white/10 bg-[#111214] p-2">
                      <input
                        type="color"
                        value={settings[key]}
                        onChange={(e) =>
                          updateSetting(key, e.target.value)
                        }
                        className="h-9 w-12 cursor-pointer rounded border-0 bg-transparent"
                      />
                      <input
                        value={settings[key]}
                        onChange={(e) =>
                          updateSetting(key, e.target.value)
                        }
                        className="w-full bg-transparent text-sm uppercase outline-none"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-7">
                <label className={labelClass}>Preset Themes</label>
                <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {[
                    { name: "Gaming Orange", primary: "#f97316", secondary: "#7c3aed" },
                    { name: "Cyber Purple", primary: "#a855f7", secondary: "#06b6d4" },
                    { name: "Neon Green", primary: "#22c55e", secondary: "#0ea5e9" },
                  ].map((theme) => (
                    <button
                      key={theme.name}
                      onClick={() => {
                        updateSetting("primaryColor", theme.primary);
                        updateSetting("secondaryColor", theme.secondary);
                      }}
                      className="rounded-lg border border-white/10 p-3 text-left hover:border-orange-500/50"
                    >
                      <div className="mb-3 flex gap-2">
                        <span
                          className="h-6 w-6 rounded-full"
                          style={{ backgroundColor: theme.primary }}
                        />
                        <span
                          className="h-6 w-6 rounded-full"
                          style={{ backgroundColor: theme.secondary }}
                        />
                      </div>
                      <span className="text-xs text-gray-300">
                        {theme.name}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Typography */}
          {activeSection === "typography" && (
            <div className="rounded-xl border border-white/[0.07] bg-[#191a1d] p-5 md:p-6">
              <h2 className="text-lg font-semibold">Typography</h2>
              <p className="mt-1 text-sm text-gray-500">
                Select the font used throughout your public website.
              </p>

              <div className="mt-7">
                <label className={labelClass}>Website Font</label>
                <select
                  className={inputClass}
                  value={settings.font}
                  onChange={(e) => updateSetting("font", e.target.value)}
                >
                  <option value="Inter">Inter</option>
                  <option value="Roboto">Roboto</option>
                  <option value="Poppins">Poppins</option>
                  <option value="Montserrat">Montserrat</option>
                  <option value="Open Sans">Open Sans</option>
                </select>
              </div>

              <div className="mt-6 rounded-lg border border-white/10 bg-[#111214] p-5">
                <p className="text-xs text-gray-500">Typography Preview</p>
                <h3
                  className="mt-4 text-2xl font-bold"
                  style={{ fontFamily: settings.font }}
                >
                  Your Gaming Universe
                </h3>
                <p
                  className="mt-2 text-sm text-gray-400"
                  style={{ fontFamily: settings.font }}
                >
                  Experience your gaming content with a unique visual identity.
                </p>
              </div>
            </div>
          )}

          {/* Homepage Content */}
          {activeSection === "homepage" && (
            <div className="rounded-xl border border-white/[0.07] bg-[#191a1d] p-5 md:p-6">
              <h2 className="text-lg font-semibold">Homepage Content</h2>
              <p className="mt-1 text-sm text-gray-500">
                Customize the main banner of your public gaming website.
              </p>

              <div className="mt-7">
                <label className={labelClass}>Hero Heading</label>
                <input
                  className={inputClass}
                  value={settings.heroTitle}
                  onChange={(e) =>
                    updateSetting("heroTitle", e.target.value)
                  }
                />
              </div>

              <div className="mt-5">
                <label className={labelClass}>Hero Description</label>
                <textarea
                  rows={4}
                  className={inputClass}
                  value={settings.heroDescription}
                  onChange={(e) =>
                    updateSetting("heroDescription", e.target.value)
                  }
                />
              </div>
            </div>
          )}

          {/* SEO */}
          {activeSection === "seo" && (
            <div className="rounded-xl border border-white/[0.07] bg-[#191a1d] p-5 md:p-6">
              <h2 className="text-lg font-semibold">Domain & SEO</h2>
              <p className="mt-1 text-sm text-gray-500">
                Manage search engine information for your website.
              </p>

              <div className="mt-7">
                <label className={labelClass}>Meta Title</label>
                <input
                  className={inputClass}
                  value={settings.metaTitle}
                  onChange={(e) =>
                    updateSetting("metaTitle", e.target.value)
                  }
                />
              </div>

              <div className="mt-5">
                <label className={labelClass}>Meta Description</label>
                <textarea
                  rows={4}
                  className={inputClass}
                  value={settings.metaDescription}
                  onChange={(e) =>
                    updateSetting("metaDescription", e.target.value)
                  }
                />
              </div>

              <div className="mt-5 rounded-lg border border-white/10 bg-[#111214] p-4">
                <label className={labelClass}>Custom Domain</label>
                <p className="mt-2 text-sm text-gray-400">
                  Domain configuration will be available after backend
                  integration.
                </p>
                <span className="mt-3 inline-block rounded-full bg-yellow-500/10 px-3 py-1 text-xs text-yellow-400">
                  Not configured
                </span>
              </div>
            </div>
          )}

          {/* Live Preview */}
          <div className="overflow-hidden rounded-xl border border-white/[0.07] bg-[#191a1d]">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] p-4">
              <div className="flex items-center gap-2">
                <Eye size={17} className="text-orange-400" />
                <h2 className="font-semibold">Live Website Preview</h2>
              </div>

              <div className="flex rounded-lg border border-white/10 bg-[#111214] p-1">
                <button
                  onClick={() => setPreviewMode("desktop")}
                  className={`rounded-md p-2 ${
                    previewMode === "desktop"
                      ? "bg-orange-500 text-white"
                      : "text-gray-400"
                  }`}
                  aria-label="Desktop preview"
                >
                  <Monitor size={16} />
                </button>
                <button
                  onClick={() => setPreviewMode("mobile")}
                  className={`rounded-md p-2 ${
                    previewMode === "mobile"
                      ? "bg-orange-500 text-white"
                      : "text-gray-400"
                  }`}
                  aria-label="Mobile preview"
                >
                  <Smartphone size={16} />
                </button>
              </div>
            </div>

            <div className="flex justify-center bg-[#101113] p-4 md:p-6">
              <div
                className={`overflow-hidden rounded-lg border border-white/10 transition-all ${
                  previewMode === "mobile"
                    ? "w-[320px]"
                    : "w-full"
                }`}
                style={{
                  backgroundColor: settings.backgroundColor,
                  color: settings.textColor,
                  fontFamily: settings.font,
                }}
              >
                <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-4">
                  <div className="flex min-w-0 items-center gap-2">
                    {settings.logo ? (
                      <img
                        src={settings.logo}
                        alt="Logo"
                        className="h-8 w-8 object-contain"
                      />
                    ) : (
                      <div
                        className="flex h-8 w-8 items-center justify-center rounded-lg text-xs font-bold"
                        style={{ backgroundColor: settings.primaryColor }}
                      >
                        PG
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold">
                        {settings.siteName}
                      </p>
                      <p className="truncate text-[10px] opacity-60">
                        {settings.tagline}
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3 text-[10px] opacity-70">
                    <span>Home</span>
                    <span>Videos</span>
                    <span>About</span>
                  </div>
                </div>

                <div className="px-5 py-12 text-center md:px-10">
                  <span
                    className="inline-block rounded-full px-3 py-1 text-[10px]"
                    style={{
                      backgroundColor: `${settings.primaryColor}22`,
                      color: settings.primaryColor,
                    }}
                  >
                    WELCOME TO {settings.siteName}
                  </span>

                  <h2 className="mx-auto mt-5 max-w-xl text-2xl font-extrabold leading-tight md:text-4xl">
                    {settings.heroTitle}
                  </h2>

                  <p className="mx-auto mt-4 max-w-lg text-xs opacity-60 md:text-sm">
                    {settings.heroDescription}
                  </p>

                  <button
                    className="mt-7 rounded-lg px-5 py-3 text-xs font-semibold text-white"
                    style={{ backgroundColor: settings.primaryColor }}
                  >
                    Explore Videos
                  </button>

                  <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-3">
                    {[1, 2, 3].slice(
                      0,
                      previewMode === "mobile" ? 2 : 3
                    ).map((item) => (
                      <div
                        key={item}
                        className="aspect-video rounded-lg border border-white/10 bg-white/[0.04]"
                      >
                        <div className="flex h-full items-center justify-center text-[10px] opacity-40">
                          Video Preview
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <p className="text-xs text-gray-500">
            Preview changes are currently stored in component state only.
            Save Changes does not yet publish them to your public website.
          </p>
        </div>
      </div>
    </div>
  );
}
