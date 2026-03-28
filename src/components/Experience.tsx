import { motion } from 'framer-motion';

const education = {
  period: 'Aug 2023 - Present',
  institution: 'Lovely Professional University',
  location: 'Phagwara, Punjab',
  degree: 'Bachelor of Technology in Computer Science and Engineering',
  score: 'CGPA: 8.0'
};

const schoolEducation = [
  {
    institution: 'Jawahar Navodaya Vidyalaya',
    location: 'Prayagraj, Uttar Pradesh',
    level: 'Intermediate',
    period: 'Mar 2022 - May 2023',
    details: 'PCM',
    score: 'Percentage: 85%'
  },
  {
    institution: 'Jawahar Navodaya Vidyalaya',
    location: 'Prayagraj, Uttar Pradesh',
    level: 'Matriculation',
    period: 'Mar 2020 - May 2021',
    details: '',
    score: 'Percentage: 97.8%'
  }
];

const internshipAndTraining = [
  {
    period: 'Aug 2025 - Sep 2025',
    title: 'Front-End Web Development Internship',
    organization: 'AICTE & Edunet Foundation',
    highlights: [
      'Completed a certified 6-week curriculum with weekly mentor sessions on UI/UX, responsive design, and modern frontend workflows.',
      'Built and deployed a project-based web solution, then submitted a production-ready GitHub codebase for evaluation.',
      'Strengthened practical skills in HTML5, CSS, JavaScript, Bootstrap, Tailwind CSS, React, and component-driven architecture.'
    ],
    tools: ['React', 'JavaScript', 'Tailwind CSS', 'Bootstrap', 'GitHub']
  },
  {
    period: 'Jun 2025 - Jul 2025',
    title: 'Placement Ace - Java Bootcamp (LeetCode-Codeforces Edition)',
    organization: 'Lovely Professional University',
    highlights: [
      'Completed intensive training in Java, data structures, algorithms, and competitive programming patterns.',
      'Practiced arrays, strings, linked lists, stacks, queues, trees, graphs, recursion, and dynamic programming under timed challenges.',
      'Improved problem-solving speed, coding accuracy, and time-space complexity optimization for placement readiness.'
    ],
    tools: ['Java', 'DSA', 'Competitive Programming']
  }
];

const smoothEase: [number, number, number, number] = [0.23, 1, 0.32, 1];

const Experience = () => {
  return (
    <section id="resume" className="border-t border-zinc-200 bg-[#f7f7f8] px-6 py-24 text-zinc-900 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1280px]">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: smoothEase }}
          className="mb-14 text-4xl font-black tracking-tight text-black md:text-6xl"
        >
          Education <span className="text-zinc-500">& Internship</span>
        </motion.h2>

        <div className="grid gap-10 md:grid-cols-2 md:gap-14">
          {/* Education */}
          <motion.div
            id="education"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.1, ease: smoothEase }}
            className="scroll-mt-28 rounded-2xl border border-zinc-200 bg-white/70 p-6 backdrop-blur-sm"
          >
            <div className="mb-4 flex items-start justify-between gap-3 border-b border-zinc-200 pb-4">
              <span className="text-xs font-black uppercase tracking-[0.16em] text-zinc-500">Education</span>
              <span className="text-xs font-semibold uppercase tracking-[0.12em] text-zinc-400">{education.period}</span>
            </div>

            <h3 className="mb-1 text-2xl font-black tracking-tight text-black">{education.institution}</h3>
            <p className="mb-1 text-sm font-semibold text-zinc-500">{education.location}</p>
            <p className="mb-3 text-sm leading-relaxed text-zinc-600">{education.degree}</p>

            <div className="mb-6 inline-flex rounded-full border border-zinc-300 bg-zinc-50 px-4 py-1.5 text-xs font-black uppercase tracking-[0.14em] text-zinc-600">
              {education.score}
            </div>

            <div className="mb-2 border-t border-zinc-200 pt-5">
              <div className="space-y-6">
                {schoolEducation.map((entry) => (
                  <div key={`${entry.level}-${entry.period}`}>
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <h4 className="text-lg font-black tracking-tight text-black">{entry.institution}</h4>
                      <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-zinc-400">{entry.period}</span>
                    </div>
                    <p className="mb-1 text-sm font-semibold text-zinc-500">{entry.location}</p>
                    <p className="text-sm leading-relaxed text-zinc-600">{entry.level}</p>
                    {entry.details && <p className="mt-1 text-sm leading-relaxed text-zinc-600">{entry.details}</p>}
                    <div className="mt-3 inline-flex rounded-full border border-zinc-300 bg-zinc-50 px-4 py-1.5 text-xs font-black uppercase tracking-[0.14em] text-zinc-600">
                      {entry.score}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Internship And Training */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.2, ease: smoothEase }}
            className="rounded-2xl border border-zinc-200 bg-white/70 p-6 backdrop-blur-sm"
          >
            <div className="mb-4 flex items-start justify-between gap-3 border-b border-zinc-200 pb-4">
              <span className="text-xs font-black uppercase tracking-[0.16em] text-zinc-500">Internship And Training</span>
            </div>

            <div className="space-y-8">
              {internshipAndTraining.map((entry) => (
                <div
                  key={entry.title}
                  id={entry.title.includes('Internship') ? 'internship' : 'training'}
                  className="scroll-mt-28 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-black tracking-tight text-black">{entry.title}</h3>
                    <span className="text-[11px] font-semibold uppercase tracking-[0.1em] text-zinc-400">{entry.period}</span>
                  </div>

                  <p className="text-sm font-semibold text-zinc-600">{entry.organization}</p>

                  <ul className="space-y-2">
                    {entry.highlights.map((point) => (
                      <li key={point} className="flex gap-2 text-sm leading-relaxed text-zinc-500">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-zinc-400" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {entry.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded-full border border-zinc-300 bg-zinc-50 px-3 py-1 text-[10px] font-black uppercase tracking-[0.12em] text-zinc-600"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
};
export default Experience;
