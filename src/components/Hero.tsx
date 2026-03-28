import { motion } from 'framer-motion';
import { ArrowRight, Download, Github, Linkedin, Twitter } from 'lucide-react';

const navigation = ['About', 'Skills', 'Projects', 'Education', 'Internship', 'Training', 'Connect'];
const systemHeavy =
  'ui-sans-serif, system-ui, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"';
const smoothEase: [number, number, number, number] = [0.22, 1, 0.36, 1];
const sectionLink = (item: string) => {
  if (item === 'Connect') {
    return '#contact';
  }
  return `#${item.toLowerCase()}`;
};

const Hero = () => {
  const socials = [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/khushi-tripathii/', icon: Linkedin },
    { label: 'GitHub', href: 'https://github.com/tripathi-khushi', icon: Github },
    { label: 'Twitter', href: '#', icon: Twitter }
  ];

  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#f7f7f8] pt-8 text-zinc-600"
      style={{
        backgroundImage:
          'linear-gradient(to right, rgba(0, 0, 0, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(0, 0, 0, 0.045) 1px, transparent 1px)',
        backgroundSize: '50px 50px'
      }}
    >
      <div className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col px-6 pb-12 md:px-12">
        <motion.header
          initial={{ opacity: 0, y: -18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: smoothEase }}
          className="flex items-start justify-between gap-5"
        >
          <a href="#home" className="group flex cursor-pointer flex-col leading-none">
            <div
              className="text-xl font-extrabold uppercase tracking-tighter leading-none text-black"
              style={{ fontFamily: systemHeavy, fontStyle: 'normal', fontWeight: 900 }}
            >
              <span>KHUSHI </span>
              <span className="text-zinc-400 transition-colors duration-500 group-hover:text-black">TRIPATHI</span>
            </div>
            <span className="mt-1.5 flex items-center gap-2 text-[9px] font-mono uppercase tracking-[0.4em] text-zinc-400">
              <span className="h-[1px] w-2 bg-zinc-300" />
              FullStack Developer
            </span>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            {navigation.map((item) => (
              <a
                key={item}
                href={sectionLink(item)}
                className="text-[12px] font-semibold uppercase tracking-widest text-zinc-500 transition-colors duration-300 hover:text-black"
              >
                {item}
              </a>
            ))}
          </nav>
        </motion.header>

        <div className="mt-20 flex grow items-center">
          <div className="w-full">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: smoothEase }}
            className="mb-10 inline-flex items-center gap-3 rounded-full border border-zinc-200 bg-zinc-50/80 px-3 py-1 backdrop-blur-sm"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
            </span>
            <span className="text-[10px] font-mono font-bold uppercase tracking-[0.15em] text-zinc-600">Available for Projects</span>
          </motion.div>

            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-9">
                <motion.div
                  initial={{ opacity: 0, x: -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.9, delay: 0.2, ease: smoothEase }}
                  className="mb-8 space-y-2"
                >
                  <h1
                    className="text-6xl font-black tracking-tighter text-black leading-[0.85] md:text-8xl lg:text-9xl"
                    style={{ fontFamily: systemHeavy, fontStyle: 'normal', fontWeight: 900 }}
                  >
                    KHUSHI <br />
                    <span className="text-zinc-400">TRIPATHI</span>
                  </h1>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 34 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.85, delay: 0.35, ease: smoothEase }}
                  className="flex flex-col gap-6 md:flex-row md:items-center md:gap-12"
                >
                  <div className="flex items-center gap-4">
                    <span className="h-[1px] w-12 bg-black" />
                    <h2 className="text-sm font-bold uppercase tracking-[0.3em] text-black md:text-lg" style={{ fontFamily: systemHeavy }}>
                      Developer <span className="font-light text-zinc-400">&</span> Designer
                    </h2>
                  </div>
                  <p className="max-w-sm border-l border-zinc-200 pl-6 text-sm leading-relaxed text-zinc-500 md:text-base">
                    Crafting high-performance digital interfaces with a focus on functional minimalism and clean architecture.
                  </p>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.75, delay: 0.55 }}
                  className="mt-12 flex flex-row flex-wrap gap-4"
                >
                  <a
                    href="#contact"
                    className="group relative flex min-w-[180px] flex-1 items-center justify-center overflow-hidden rounded-full bg-black px-8 py-4 text-center text-white transition-all duration-300 hover:pr-10 md:flex-initial"
                  >
                    <span className="relative z-10 flex items-center gap-2 text-xs font-black uppercase tracking-widest" style={{ fontFamily: systemHeavy }}>
                      Collaborate
                      <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                    </span>
                  </a>
                  <a
                    href="https://drive.google.com/file/d/1rjXH-IcUEf163NRa61w-HYSk3LXSXPCE/view?usp=sharing"
                    className="flex min-w-[180px] flex-1 items-center justify-center gap-2 rounded-full border border-black bg-white px-8 py-4 text-xs font-black uppercase tracking-widest text-black transition-all hover:bg-zinc-50 md:flex-initial"
                    style={{ fontFamily: systemHeavy }}
                  >
                    Resume
                    <Download size={16} />
                  </a>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.7 }}
                className="hidden items-end gap-8 lg:col-span-3 lg:flex lg:flex-col"
              >
                {socials.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      className="group flex items-center gap-4 text-zinc-400 transition-all duration-500"
                      style={{ transitionDelay: `${800 + index * 100}ms` }}
                    >
                      <span className="-translate-x-2 text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-black opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
                        {social.label}
                      </span>
                      <div className="rounded-full border border-transparent p-3 transition-all duration-500 ease-in-out group-hover:rotate-[360deg] group-hover:border-zinc-100 group-hover:bg-black group-hover:text-white">
                        <Icon size={20} strokeWidth={2} />
                      </div>
                    </a>
                  );
                })}
                <div className="mr-[22px] mt-4 h-24 w-[1px] bg-zinc-200" />
              </motion.div>
            </div>

            <div className="mt-20 flex justify-center gap-10 border-t border-zinc-200 pt-8 lg:hidden">
              {socials.map((social) => {
                const Icon = social.icon;
                return (
                  <a key={social.label} href={social.href} className="text-zinc-600 transition-colors hover:text-black" aria-label={social.label}>
                    <Icon size={22} strokeWidth={2} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
