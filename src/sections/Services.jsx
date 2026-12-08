
import { useEffect, useState } from "react";
import {
  Code2,
  Database,
  Layout,
  Smartphone,
  Globe,
  Server,
} from "lucide-react";

import SectionHeading from "../components/SectionHeading";
import { getServices } from "../services/services";

const iconMap = {
  Code2,
  Database,
  Layout,
  Smartphone,
  Globe,
  Server,
};

export default function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getServices()
      .then(setServices)
      .catch(() => setError("Unable to load services"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section id="services" className="py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="What I do"
          title="Services I offer"
          description="Practical development services to bring digital ideas to life."
        />

        {loading && (
          <p className="text-slate-400">Loading services...</p>
        )}

        {error && (
          <p className="text-red-400">{error}</p>
        )}

        {!loading && !error && (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => {
              const Icon = iconMap[service.icon] || Code2;

              return (
                <article
                  key={service.documentId}
                  className="glass rounded-2xl p-7 transition hover:-translate-y-1"
                >
                  <div className="mb-6 inline-flex rounded-xl bg-violet-400/10 p-4 text-violet-300">
                    <Icon size={26} />
                  </div>

                  <h3 className="text-xl font-bold text-white">
                    {service.title}
                  </h3>

                  <p className="mt-3 leading-7 text-slate-400">
                    {service.description}
                  </p>

                  {service.featured && (
                    <span className="mt-5 inline-block rounded-full bg-violet-400/10 px-3 py-1 text-xs text-violet-300">
                      Featured
                    </span>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
