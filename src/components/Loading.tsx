
import { motion } from "framer-motion";

interface LoadingSpinnerProps {
  message?: string;
}

export default function LoadingSpinner({
  message = "Loading your workspace...",
}: LoadingSpinnerProps) {
  return (
    <div className="flex min-h-[60vh] w-full flex-col items-center justify-center gap-5 bg-[#111214]">

      {/* Animated Spinner */}
      <div className="relative flex h-16 w-16 items-center justify-center">

        <motion.div
          className="absolute inset-0 rounded-full border-4 border-white/10 border-t-orange-500"
          animate={{ rotate: 360 }}
          transition={{
            duration: 1,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        <motion.div
          className="absolute inset-2 rounded-full border-2 border-white/10 border-b-red-500"
          animate={{ rotate: -360 }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: "linear",
          }}
        />

        <i className="pi pi-play text-lg text-orange-400" />
      </div>

      {/* Loading Text */}
      <div className="text-center">
        <motion.p
          initial={{ opacity: 0.4 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: 0.8,
            repeat: Infinity,
            repeatType: "reverse",
          }}
          className="text-sm font-medium tracking-wide text-gray-200"
        >
          {message}
        </motion.p>

        <p className="mt-1 text-xs text-gray-500">
          Please wait a moment
        </p>
      </div>

      {/* Loading Progress Indicator */}
      <div className="h-1 w-32 overflow-hidden rounded-full bg-white/10">
        <motion.div
          className="h-full w-1/2 rounded-full bg-gradient-to-r from-red-500 to-orange-500"
          animate={{ x: ["-100%", "200%"] }}
          transition={{
            duration: 1.2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

    </div>
  );
}
