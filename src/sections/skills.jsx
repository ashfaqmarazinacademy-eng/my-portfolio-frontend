


import { useEffect, useState } from "react";
import { Code2, Database, Palette, Server, Layers3, Globe2 } from "lucide-react";
import SectionHeading from "../components/SectionHeading";
import { getSkills } from "../services/skills";

const iconMap = {
  Code2,
  Database,
  Palette,
  Server,
  Layers3,
  Globe2,
};

export default function Skills() {
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getSkills()
      .then(setSkills)
      .catch(() => setError("Unable to load skills"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section id="skills" className="py-24">
      <div className="section-shell">
        <SectionHeading
          eyebrow="My toolkit"
          title="Skills & technologies"
          description="A growing set of tools and technologies I use to design, develop, and deliver web applications."
        />

        {loading && <p className="text-slate-400">Loading skills...</p>}

        {error && <p className="text-red-400">{error}</p>}

        {!loading && !error && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((skill) => {
              const Icon = iconMap[skill.icon] || Code2;
              const level = Math.min(
                100,
                Math.max(0, Number(skill.proficiency) || 0)
              );

              return (
                <article
                  key={skill.documentId}
                  className="glass rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:border-violet-400/30"
                >
                  <div className="flex items-center justify-between">
                    <span className="rounded-xl bg-violet-400/10 p-3 text-violet-300">
                      <Icon size={22} />
                    </span>
                    <span className="text-sm font-bold text-slate-400">
                      {level}%
                    </span>
                  </div>

                  <h3 className="mt-5 font-bold text-white">
                    {skill.name}
                  </h3>

                  <p className="mt-2 text-sm text-slate-400">
                    {skill.note || skill.category}
                  </p>

                  <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-slate-700">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-violet-500 to-cyan-400"
                      style={{ width: `${level}%` }}
                    />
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
