import { motion } from 'framer-motion';

const Biography = () => {
  const smoothEase: [number, number, number, number] = [0.22, 1, 0.36, 1];

  const details = [
    { label: 'Location', value: 'Jalandhar, India' },
    { label: 'Status', value: 'Open to Work' }
  ];

  return (
    <section id="about" className="relative border-t border-zinc-200 bg-[#f7f7f8] py-24 text-zinc-900">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-120px' }}
          transition={{ duration: 0.7, ease: smoothEase }}
          className="mb-12 md:mb-16"
        >
          <div className="max-w-xl">
            <h2 className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 md:mb-3 md:text-sm">
              <span className="h-[1px] w-6 bg-gray-300 md:w-8" />
              Biography
            </h2>
            <h3 className="text-4xl font-black tracking-tight text-black md:text-6xl">
              What <span className="font-bold text-gray-400">I Do</span>
            </h3>
          </div>
        </motion.div>

        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-120px' }}
            transition={{ duration: 0.75, ease: smoothEase }}
            className="flex justify-center lg:col-span-4 lg:justify-start"
          >
            <div className="relative w-full max-w-[390px]">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-50 shadow-sm">
                <img src="/profile.jpg" alt="Khushi Tripathi" className="h-full w-full object-cover" />
                <div className="absolute left-4 top-4 rounded-md border border-zinc-200/70 bg-white/90 px-3 py-1 shadow-sm backdrop-blur-md">
                  <div className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-green-500" />
                    <span className="text-[9px] font-black uppercase tracking-widest text-zinc-600">Active</span>
                  </div>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between px-1">
                <div className="h-[1px] flex-1 bg-zinc-200" />
                <span className="px-3 text-[10px] font-mono uppercase tracking-[0.3em] text-zinc-300">Profile v.26</span>
                <div className="h-[1px] flex-1 bg-zinc-200" />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-120px' }}
            transition={{ duration: 0.75, delay: 0.08, ease: smoothEase }}
            className="lg:col-span-8"
          >
            <div className="mb-6 inline-flex items-center gap-2">
              <div className="h-1 w-1 rounded-full bg-black" />
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-400">The Digital Architect</span>
            </div>

            <div className="space-y-5">
              <h3 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight text-zinc-900 md:text-5xl">
                Building refined digital products with a focus on <span className="text-zinc-400">functional minimalism</span> and full-stack engineering.
              </h3>
              <p className="max-w-xl text-base leading-relaxed text-zinc-500">
                I bridge the gap between design and high-level engineering. Based in Prayagraj, I focus on creating digital experiences that are as technically sound as they are visually intuitive.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4 border-y border-zinc-200 py-8 md:grid-cols-4">
              {details.map((item) => (
                <div key={item.label} className="space-y-1">
                  <p className="text-[9px] font-black uppercase tracking-[0.2em] text-zinc-400">{item.label}</p>
                  <p className="text-[13px] font-bold text-zinc-800">{item.value}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
export default Biography;
