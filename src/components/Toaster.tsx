
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

import {
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Info,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

type ToastType = "success" | "error" | "warning" | "info";

interface ToastItem {
  id: number;
  title: string;
  message: string;
  type: ToastType;
}

interface ToastContextType {
  showToast: (
    message: string,
    type?: ToastType,
    title?: string
  ) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(
  undefined
);

const toastStyles = {
  success: {
    icon: CheckCircle2,
    color: "text-green-400",
    border: "border-green-500/30",
    background: "bg-green-500/10",
    title: "Success",
  },
  error: {
    icon: XCircle,
    color: "text-red-400",
    border: "border-red-500/30",
    background: "bg-red-500/10",
    title: "Error",
  },
  warning: {
    icon: AlertTriangle,
    color: "text-yellow-400",
    border: "border-yellow-500/30",
    background: "bg-yellow-500/10",
    title: "Warning",
  },
  info: {
    icon: Info,
    color: "text-blue-400",
    border: "border-blue-500/30",
    background: "bg-blue-500/10",
    title: "Information",
  },
};

export function ToasterProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const showToast = useCallback(
    (
      message: string,
      type: ToastType = "success",
      title?: string
    ) => {
      const id = Date.now() + Math.random();

      setToasts((previous) => [
        ...previous,
        {
          id,
          message,
          type,
          title: title || toastStyles[type].title,
        },
      ]);

      window.setTimeout(() => {
        setToasts((previous) =>
          previous.filter((toast) => toast.id !== id)
        );
      }, 3500);
    },
    []
  );

  const removeToast = (id: number) => {
    setToasts((previous) =>
      previous.filter((toast) => toast.id !== id)
    );
  };

  return (
  
    <ToastContext.Provider value={{ showToast }}>
    {children}

    <div
        className="fixed right-4 top-4 z-[9999] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-3"
        aria-live="polite"
        aria-atomic="false"
    >
        <AnimatePresence mode="popLayout">
        {toasts.map((toast) => {
            const style = toastStyles[toast.type];
            const Icon = style.icon;

            return (
            <motion.div
                key={toast.id}
                layout
                initial={{
                opacity: 0,
                x: 80,
                scale: 0.9,
                filter: "blur(6px)",
                }}
                animate={{
                opacity: 1,
                x: 0,
                scale: 1,
                filter: "blur(0px)",
                }}
                exit={{
                opacity: 0,
                x: 100,
                scale: 0.85,
                filter: "blur(4px)",
                transition: {
                    duration: 0.25,
                    ease: "easeIn",
                },
                }}
                transition={{
                type: "spring",
                stiffness: 350,
                damping: 28,
                mass: 0.8,
                }}
                role={toast.type === "error" ? "alert" : "status"}
                className={`flex items-start gap-3 rounded-xl border p-4 shadow-2xl backdrop-blur-xl ${style.border} ${style.background}`}
            >
                <motion.div
                initial={{ scale: 0.5, rotate: -30 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{
                    type: "spring",
                    stiffness: 400,
                    damping: 15,
                    delay: 0.1,
                }}
                >
                <Icon
                    size={22}
                    className={`mt-0.5 shrink-0 ${style.color}`}
                />
                </motion.div>

                <div className="min-w-0 flex-1">
                <h4 className={`text-sm font-semibold ${style.color}`}>
                    {toast.title}
                </h4>

                <p className="mt-1 text-sm leading-relaxed text-gray-300">
                    {toast.message}
                </p>
                </div>

                <button
                type="button"
                onClick={() => removeToast(toast.id)}
                aria-label="Close notification"
                className="text-gray-400 transition hover:text-white"
                >
                <X size={17} />
                </button>
            </motion.div>
            );
        })}
        </AnimatePresence>
    </div>
    </ToastContext.Provider>

  );
}

export function useToast() {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error(
      "useToast must be used inside ToasterProvider"
    );
  }

  return context;
}
