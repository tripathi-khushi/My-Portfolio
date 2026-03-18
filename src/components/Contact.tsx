import { motion } from 'framer-motion';

const globeParticles = [
  { left: '15%', top: '17%', size: 'h-1 w-1', duration: 3.6, delay: 0.1 },
  { left: '32%', top: '9%', size: 'h-1.5 w-1.5', duration: 4.1, delay: 0.5 },
  { left: '51%', top: '20%', size: 'h-1 w-1', duration: 3.3, delay: 0.3 },
  { left: '67%', top: '12%', size: 'h-1.5 w-1.5', duration: 4.4, delay: 0.9 },
  { left: '82%', top: '23%', size: 'h-1 w-1', duration: 3.8, delay: 0.6 },
  { left: '25%', top: '33%', size: 'h-[2px] w-[8px] rounded-sm', duration: 2.9, delay: 1.1 },
  { left: '74%', top: '35%', size: 'h-[2px] w-[7px] rounded-sm', duration: 3.2, delay: 1.4 },
  { left: '58%', top: '6%', size: 'h-[2px] w-[6px] rounded-sm', duration: 3.5, delay: 0.8 }
];

const Contact = () => {
  return (
    <section id="contact" className="border-t border-zinc-800 bg-[#000000] px-6 py-20 md:px-10 md:py-28">
      <div className="max-w-[1280px] mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] as any }}
          className="mb-12 text-2xl font-display font-bold text-zinc-100 md:text-3xl"
        >
          Get In <em className="font-display italic text-zinc-400">Touch</em>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.23, 1, 0.32, 1] as any }}
          className="relative mx-auto mt-8 max-w-[460px]"
        >
          <div className="pointer-events-none absolute inset-0 z-10">
            {globeParticles.map((particle, index) => (
              <motion.span
                key={`${particle.left}-${particle.top}-${index}`}
                className={`absolute bg-white/85 ${particle.size}`}
                style={{ left: particle.left, top: particle.top }}
                animate={{
                  opacity: [0.12, 0.9, 0.18],
                  scale: [0.85, 1.15, 0.9],
                  y: [0, -2.5, 0]
                }}
                transition={{
                  duration: particle.duration,
                  delay: particle.delay,
                  repeat: Infinity,
                  repeatType: 'loop',
                  ease: 'easeInOut'
                }}
              />
            ))}
          </div>

          <img src="/QR_Globe.svg" alt="QR Globe" className="h-auto w-full" />
          <motion.img
            src="/qr-code.png"
            alt="QR code"
            animate={{
              x: ['-50%', '-48.5%', '-50%', '-51.5%', '-50%'],
              y: ['-50%', '-53%', '-50%', '-47%', '-50%'],
              rotate: [0, 0.9, 0, -0.9, 0],
              scale: [1, 1.015, 1, 0.99, 1]
            }}
            transition={{
              duration: 6.2,
              repeat: Infinity,
              repeatType: 'loop',
              ease: 'easeInOut'
            }}
            className="pointer-events-none absolute left-1/2 top-1/2 w-[30%] max-w-[122px] drop-shadow-[0_8px_18px_rgba(0,0,0,0.45)] md:w-[28%]"
          />
        </motion.div>
      </div>
    </section>
  );
};
export default Contact;
