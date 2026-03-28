import { useState } from 'react';
import { motion } from 'framer-motion';

const certifications = [
  {
    title: 'AI Foundations Associate (OCI 2025)',
    issuer: 'Oracle Cloud Infrastructure',
    period: 'Sep 2025',
    note: 'Completed foundational AI learning track under OCI 2025 certification pathway.',
    link: 'https://catalog-education.oracle.com/ords/certview/sharebadge?id=79F173DDE0A90723479B7C35856A59A23F3E8E92664C1B22E4B8C9D296F90553'
  },
  {
    title: 'Digital Marketing',
    issuer: 'Accenture (FutureLearn)',
    period: 'Sep 2025',
    note: 'Gained practical understanding of digital channels, campaign structure, and audience targeting.',
    link: 'https://www.futurelearn.com/certificates/f0nqr31'
  },
  {
    title: 'Artificial Intelligence',
    issuer: 'Accenture (FutureLearn)',
    period: 'Sep 2025',
    note: 'Studied core AI concepts, use cases, and responsible AI fundamentals.',
    link: 'https://www.futurelearn.com/certificates/t2m7jsg'
  },
  {
    title: 'Computational Theory: Language Principle & Automata',
    issuer: 'Wingspan',
    period: 'Aug 2025',
    note: 'Covered language principles, automata models, and computational foundations.',
    link: 'https://drive.google.com/file/d/1p7pTalel2yzFRw4o_pzx9ZR0Y2a8pahM/view'
  },
  {
    title: 'Introduction to Cyber Security',
    issuer: 'OpenLearn',
    period: 'Feb 2024',
    note: 'Learned baseline cybersecurity concepts including risk awareness and safe digital practices.',
    link: 'https://drive.google.com/file/d/1WBKv9wIfrXK9EhlWx0Jc7U6u3J-wgP3e/view'
  },
  {
    title: 'Responsive Web Design (300 Hours)',
    issuer: 'freeCodeCamp',
    period: 'Oct 2023',
    note: 'Built responsive pages with modern HTML/CSS patterns and accessibility-aware layouts.',
    link: 'https://drive.google.com/file/d/1Te-HYvu4MDF0IllZ-D92Vx1IosbJiDf7/view'
  },
  {
    title: 'Fundamental of Digital Marketing',
    issuer: 'Google',
    period: 'Oct 2023',
    note: 'Completed certified fundamentals covering SEO, SEM, analytics, and growth-oriented strategy.',
    link: 'https://drive.google.com/file/d/11O7Cp7KQeruAZuVUKBRGZyMtvh6I3aRo/view'
  }
];

const achievements = [
  {
    title: 'Secured 1st position in Analytical Assessment and received an award for outstanding performance',
    context: 'Recognized for exceptional analytical performance',
    period: 'Nov 2025'
  },
  {
    title: 'Solved 200+ coding problems across platforms including LeetCode and GeeksforGeeks',
    context: 'Consistent DSA and problem-solving practice',
    period: 'Jan 2025'
  },
  {
    title: 'Successfully completed a 3-day intensive technical bootcamp by LetsUpgrade in collaboration with NSDC',
    context: 'Hands-on technical upskilling bootcamp',
    period: 'Jan 2025'
  },
  {
    title: 'Earned 5-star ratings in Python, C, and C++ on HackerRank',
    context: 'Achieved through solving numerous coding challenges',
    period: 'Sep 2025'
  },
  {
    title: 'Participated in InnovateX 24-Hour Hackathon and qualified for the final round',
    context: 'Collaborative rapid product-building challenge',
    period: 'Oct 2024'
  },
  {
    title: 'Maintained strong academic consistency with an 8.0 CGPA in B.Tech CSE while actively upskilling',
    context: 'Balanced academics with certifications, coding practice, and projects',
    period: 'Ongoing'
  }
];

const smoothEase: [number, number, number, number] = [0.23, 1, 0.32, 1];

const Credentials = () => {
  const defaultVisibleCount = 4;
  const [showAllCertifications, setShowAllCertifications] = useState(false);
  const [showAllAchievements, setShowAllAchievements] = useState(false);

  const visibleCertifications = showAllCertifications
    ? certifications
    : certifications.slice(0, defaultVisibleCount);

  const visibleAchievements = showAllAchievements
    ? achievements
    : achievements.slice(0, defaultVisibleCount);

  return (
    <section id="credentials" className="border-t border-zinc-200 bg-[#f7f7f8] px-6 py-24 text-zinc-900 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1280px]">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: smoothEase }}
          className="mb-14 text-4xl font-black tracking-tight text-black md:text-6xl"
        >
          Certificates <span className="text-zinc-500">& Achievements</span>
        </motion.h2>

        <div className="grid gap-10 md:grid-cols-2 md:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.1, ease: smoothEase }}
            className="rounded-2xl border border-zinc-200 bg-white/70 p-6 backdrop-blur-sm"
          >
            <div className="mb-4 flex items-start justify-between gap-3 border-b border-zinc-200 pb-4">
              <span className="text-xs font-black uppercase tracking-[0.16em] text-zinc-500">Certifications</span>
            </div>

            <div className="space-y-6">
              {visibleCertifications.map((entry) => (
                <div key={entry.title} className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-black tracking-tight text-black">
                      <a
                        href={entry.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-zinc-600"
                      >
                        {entry.title}
                      </a>
                    </h3>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-zinc-400">{entry.period}</span>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-sm font-semibold text-zinc-600">{entry.issuer}</p>
                    <a
                      href={entry.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-zinc-300 bg-zinc-50 px-3 py-1 text-[10px] font-black uppercase tracking-[0.12em] text-zinc-600 transition-colors hover:border-zinc-400 hover:text-black"
                    >
                      Certificate
                    </a>
                  </div>
                  <p className="text-sm leading-relaxed text-zinc-500">{entry.note}</p>
                </div>
              ))}
            </div>

            {certifications.length > defaultVisibleCount && (
              <button
                type="button"
                onClick={() => setShowAllCertifications((prev) => !prev)}
                className="mt-6 text-sm font-black uppercase tracking-[0.14em] text-zinc-600 transition-colors hover:text-black"
              >
                {showAllCertifications ? 'Show less' : 'See more'}
              </button>
            )}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2, ease: smoothEase }}
            className="rounded-2xl border border-zinc-200 bg-white/70 p-6 backdrop-blur-sm"
          >
            <div className="mb-4 flex items-start justify-between gap-3 border-b border-zinc-200 pb-4">
              <span className="text-xs font-black uppercase tracking-[0.16em] text-zinc-500">Achievements</span>
            </div>

            <ul className="space-y-4">
              {visibleAchievements.map((entry) => (
                <li key={entry.title} className="space-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-black tracking-tight text-black">{entry.title}</h3>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-zinc-400">{entry.period}</span>
                  </div>
                  <p className="text-sm leading-relaxed text-zinc-500">{entry.context}</p>
                </li>
              ))}
            </ul>

            {achievements.length > defaultVisibleCount && (
              <button
                type="button"
                onClick={() => setShowAllAchievements((prev) => !prev)}
                className="mt-6 text-sm font-black uppercase tracking-[0.14em] text-zinc-600 transition-colors hover:text-black"
              >
                {showAllAchievements ? 'Show less' : 'See more'}
              </button>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Credentials;
