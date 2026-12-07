
import { animate, motion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  Area,
  AreaChart,
  ResponsiveContainer,
} from "recharts";

export function CountUp({ to }: { to: number }) {
  const [v, setV] = useState(0);

  useEffect(() => {
    const c = animate(0, to, {
      duration: 1.1,
      ease: "easeOut",
      onUpdate: (x) => setV(x),
    });

    return () => c.stop();
  }, [to]);

  return (
    <>
      {to % 1
        ? v.toFixed(1)
        : Math.round(v).toLocaleString()}
    </>
  );
}

interface KpiCardProps {
  label: string;
  value: number;
  delta: number;
  icon: string;
  spark: { v: number }[];
}

export default function KpiCard({
  label,
  value,
  delta,
  icon,
  spark,
}: KpiCardProps) {
  const up = delta >= 0;

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 18 },
        show: { opacity: 1, y: 0 },
      }}
      whileHover={{ y: -3 }}
      className="
        glass w-full min-w-0 overflow-hidden
        rounded-xl p-3
        sm:rounded-2xl sm:p-4
        transition-all duration-300
      "
    >
      {/* Header */}
      <div className="flex min-w-0 items-start justify-between gap-2">

        <span className="
          min-w-0 flex-1 break-words
          text-[11px] leading-relaxed text-mute
          sm:text-sm
        ">
          {label}
        </span>

        <span className="
          grid size-8 shrink-0 place-items-center
          rounded-lg grad-bg
          sm:size-10 sm:rounded-xl
        ">
          <i className={`pi ${icon} text-xs text-white sm:text-sm`} />
        </span>

      </div>

      {/* KPI Value */}
      <div className="
        mt-3 min-w-0
        font-display font-semibold grad-text
        text-xl leading-tight
        sm:mt-2 sm:text-3xl
        break-words
      ">
        <CountUp to={value} />
      </div>

      {/* Footer */}
      <div className="
        mt-3 flex min-w-0 items-end
        justify-between gap-1
        sm:mt-2 sm:gap-2
      ">

        {/* Percentage Change */}
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
          className={`
            min-w-0 flex-1 break-words
            text-[9px] leading-relaxed
            sm:text-xs
            ${up ? "text-ok" : "text-bad"}
          `}
        >
          <i className={`
            pi
            ${up ? "pi-arrow-up-right" : "pi-arrow-down-right"}
            mr-1 text-[9px]
          `} />

          {Math.abs(delta)}% vs previous 30 days
        </motion.span>

        {/* Sparkline */}
        <div className="
          h-7 w-12 shrink-0
          sm:h-8 sm:w-20
        ">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={spark}>
              <Area
                dataKey="v"
                stroke="var(--tenant-secondary)"
                fill="var(--tenant-secondary)"
                fillOpacity={0.15}
                strokeWidth={1.5}
                isAnimationActive={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

      </div>
    </motion.div>
  );
}
