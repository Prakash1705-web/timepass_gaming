
import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

interface ProfileContextType {
  avatarUrl: string | null;
  setAvatarUrl: (url: string | null) => void;
}

const ProfileContext = createContext<ProfileContextType | undefined>(
  undefined
);

export function ProfileProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [avatarUrl, setAvatarUrl] = useState<string | null>(null);

  return (
    <ProfileContext.Provider
      value={{ avatarUrl, setAvatarUrl }}
    >
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  const context = useContext(ProfileContext);

  if (!context) {
    throw new Error(
      "useProfile must be used inside ProfileProvider"
    );
  }

  return context;
}
