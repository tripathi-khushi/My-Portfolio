import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';

const showcaseRows = [
  ['React', 'JavaScript', 'HTML', 'CSS', 'Tailwind', 'Python', 'Java', 'C++', 'MongoDB'],
  ['Firebase', 'Git', 'Github', 'Figma', 'Canva', 'Wireframing', 'Prototyping', 'Brand Design'],
  ['AWS', 'Graphics Design']
];

const skillChipClass =
  'group relative cursor-default whitespace-nowrap rounded-2xl border border-zinc-300 bg-zinc-50 px-6 py-2.5 text-base font-bold tracking-tight text-zinc-600 shadow-[0_1px_0_rgba(0,0,0,0.04)] transition-all duration-200 hover:-translate-x-[1px] hover:-translate-y-[1px] hover:border-black hover:text-black hover:shadow-[4px_4px_0_0_#111111] md:px-8 md:py-3 md:text-lg';

const Inventory = () => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.06 }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.23, 1, 0.32, 1] as any } }
  };

  return (
    <section
      id="skills"
      className="relative border-t border-zinc-200 bg-[#f7f7f8] pb-28 pt-28 text-zinc-900 md:pb-36 md:pt-32"
      style={{
        backgroundImage: 'radial-gradient(circle, rgba(17, 17, 17, 0.08) 1px, transparent 1.2px)',
        backgroundSize: '28px 28px'
      }}
    >
      <div className="mx-auto max-w-[1500px] px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-120px' }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] as any }}
          className="mb-20 md:mb-24"
        >
          <h2 className="mb-5 flex items-center gap-3 text-[11px] font-black uppercase tracking-[0.25em] text-zinc-400 md:text-sm">
            <span className="h-[1px] w-12 bg-zinc-300" />
            Inventory
          </h2>
          <h3 className="text-5xl font-black leading-[0.95] tracking-tight text-black md:text-[4.5rem]">
            Tech <span className="text-zinc-500">Stack</span>
          </h3>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-120px' }}
          className="mx-auto flex max-w-[1340px] flex-col items-center gap-6 md:gap-7"
        >
          {showcaseRows.map((row) => (
            <div key={row.join('-')} className="flex w-full flex-wrap items-center justify-center gap-4 px-3 md:gap-6 md:px-8 xl:flex-nowrap">
              {row.map((item) => (
                <motion.span
                  key={item}
                  variants={itemVariants}
                  className={skillChipClass}
                >
                  {item}
                  <span className="pointer-events-none absolute -right-[3px] top-0 h-2.5 w-2.5 rounded-full bg-black opacity-0 transition-opacity duration-150 group-hover:opacity-100" />
                </motion.span>
              ))}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
export default Inventory;
