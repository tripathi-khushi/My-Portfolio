import { useMemo } from 'react';
import { motion } from 'framer-motion';

const GithubPulse = () => {
  // Generate stable heatmap data once
  const heatmapData = useMemo(() => {
    const data: number[][] = [];
    for (let w = 0; w < 52; w++) {
      const week: number[] = [];
      for (let d = 0; d < 7; d++) {
        week.push(Math.random());
      }
      data.push(week);
    }
    return data;
  }, []);

  const getColor = (val: number) => {
    if (val > 0.85) return 'bg-[#216e39]';
    if (val > 0.65) return 'bg-[#30a14e]';
    if (val > 0.4) return 'bg-[#40c463]';
    if (val > 0.2) return 'bg-[#9be9a8]';
    return 'bg-[#ebedf0]';
  };

  return (
    <section className="py-20 px-6 md:px-10 md:py-28 border-t border-border">
      <div className="max-w-[1280px] mx-auto">
        {/* Header with stats */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] as any }}
            className="text-2xl md:text-3xl font-display font-bold text-foreground"
          >
              GitHub <em className="font-display italic">Pulse</em>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex gap-10"
          >
            <div className="text-center">
              <span className="block text-3xl md:text-4xl font-display font-bold text-foreground">7</span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted mt-1">Followers</span>
            </div>
            <div className="text-center">
              <span className="block text-3xl md:text-4xl font-display font-bold text-foreground">640</span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted mt-1">Commits</span>
            </div>
            <div className="text-center">
              <span className="block text-3xl md:text-4xl font-display font-bold text-foreground">26</span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-muted mt-1">Repos</span>
            </div>
          </motion.div>
        </div>

        {/* Contribution Graph */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="w-full overflow-x-auto pb-4"
        >
          <div className="flex gap-[3px] min-w-[700px]">
            {heatmapData.map((week, wi) => (
              <div key={wi} className="flex flex-col gap-[3px]">
                {week.map((val, di) => (
                  <div key={di} className={`w-[12px] h-[12px] rounded-[2px] ${getColor(val)}`}></div>
                ))}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Footer link */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-6 flex justify-end"
        >
          <a href="https://github.com/tripathi-khushi" target="_blank" rel="noopener noreferrer" className="text-xs font-medium text-muted hover:text-foreground flex items-center gap-2 group transition-colors">
            View Full Profile
            <svg className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
};
export default GithubPulse;
