import { motion } from "framer-motion";
import { CountUp } from "../components/KpiCard";
import { tenants } from "../mock/data";
const stats = [
  ["Total gaming channels", tenants.length, "pi-building"],
  ["Active tenants", 2, "pi-check-circle"],
  ["Inactive tenants", 1, "pi-pause"],
  ["Total users", 27, "pi-users"],
  ["Total videos", 412, "pi-video"],
  ["Monthly revenue ($)", 3480, "pi-wallet"],
] as const;
export default function SuperAdminOverview() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Platform overview</h1>
      <motion.div
        initial="hidden"
        animate="show"
        transition={{ staggerChildren: 0.06 }}
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3"
      >
        {stats.map(([l, v, i]) => (
          <motion.div
            key={l}
            variants={{
              hidden: { opacity: 0, y: 18 },
              show: { opacity: 1, y: 0 },
            }}
            whileHover={{ y: -3 }}
            className="glass rounded-2xl p-4"
          >
            <div className="flex justify-between text-sm text-mute">
              {l}
              <i className={`pi ${i}`} />
            </div>
            <div className="mt-2 font-display text-3xl font-semibold grad-text">
              <CountUp to={v} />
            </div>
          </motion.div>
        ))}
      </motion.div>
      <section className="glass rounded-2xl p-4">
        <h2 className="mb-2 font-semibold">Recently registered channels</h2>
        {tenants.map((t) => (
          <div
            key={t.id}
            className="flex items-center gap-3 border-t border-white/5 py-3 text-sm"
          >
            <span
              className="size-8 rounded-lg"
              style={{
                background: `linear-gradient(135deg,${t.primary},${t.secondary})`,
              }}
            />
            {t.name}
          </div>
        ))}
      </section>
    </div>
  );
}
