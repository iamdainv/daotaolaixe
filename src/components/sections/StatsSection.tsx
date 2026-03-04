import { STATS } from "@/lib/constants";

export default function StatsSection() {
  return (
    <section className="py-14 bg-gradient-to-r from-blue-700 to-blue-600">
      <div className="container-custom">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center group">
              <div className="text-4xl mb-2 group-hover:scale-110 transition-transform duration-200">
                {stat.icon}
              </div>
              <div className="text-3xl sm:text-4xl font-extrabold text-amber-300 mb-1">
                {stat.value}
              </div>
              <div className="text-blue-200 text-sm font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
