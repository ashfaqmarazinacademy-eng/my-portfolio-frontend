
import { useEffect, useState } from "react";
import {
  BriefcaseBusiness,
  GraduationCap,
} from "lucide-react";

import SectionHeading from "../components/SectionHeading";
import { getExperience } from "../services/experience";

export default function Experience() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getExperience()
      .then(setItems)
      .catch(() => setError("Unable to load experience"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section
      id="experience"
      className="border-y border-white/5 bg-[#0e1528] py-24"
    >
      <div className="section-shell">
        <SectionHeading
          eyebrow="My journey"
          title="Education & experience"
          description="A snapshot of the learning and professional experiences that have shaped my development."
        />

        {loading && (
          <p className="text-slate-400">
            Loading experience...
          </p>
        )}

        {error && (
          <p className="text-red-400">{error}</p>
        )}

        {!loading && !error && (
          <div className="relative ml-2 space-y-8 border-l border-violet-400/30 pl-8 sm:ml-4 sm:pl-10">
            {items.map((item) => {
              const Icon = item.education
                ? GraduationCap
                : BriefcaseBusiness;

              return (
                <article
                  key={item.documentId}
                  className="relative"
                >
                  <span className="absolute -left-[2.67rem] top-1 grid h-7 w-7 place-items-center rounded-full border border-violet-400/40 bg-[#0e1528] text-violet-300 sm:-left-[3.17rem]">
                    <Icon size={14} />
                  </span>

                  <div className="glass rounded-2xl p-6">
                    <p className="text-xs font-bold uppercase tracking-[.16em] text-violet-300">
                      {item.date}
                    </p>

                    <h3 className="mt-2 text-lg font-bold text-white">
                      {item.role}
                    </h3>

                    <p className="mt-1 text-sm font-medium text-slate-300">
                      {item.company}
                    </p>

                    <p className="mt-4 leading-7 text-slate-400">
                      {item.detail}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
