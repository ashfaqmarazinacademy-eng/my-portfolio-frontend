import { useEffect, useState } from "react";
import { getAbout } from "../services/about";

export default function About() {
  const [about, setAbout] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getAbout()
      .then(setAbout)
      .catch(() => setError("Unable to load About content."))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading About...</p>;
  if (error) return <p>{error}</p>;
  if (!about) return <p>No About content available.</p>;

  return (
    <section id="about" className="py-20">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold">
          {about.heading}
        </h2>

        <p className="mt-4 text-lg">
          {about.introduction}
        </p>

        <p className="mt-4">
          {about.description}
        </p>

        <div className="mt-8 flex gap-8">
          <div>
            <h3 className="text-2xl font-bold">
              {about.yearsExperience}+
            </h3>
            <p>Years Experience</p>
          </div>

          <div>
            <h3 className="text-2xl font-bold">
              {about.projectsCompleted}+
            </h3>
            <p>Projects Completed</p>
          </div>
        </div>
      </div>
    </section>
  );
}