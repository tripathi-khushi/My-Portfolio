const Footer = () => {
  return (
    <footer className="border-t border-zinc-800 bg-[#000000] px-6 py-8 md:px-10">
      <div className="max-w-[1280px] mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-xs font-medium text-zinc-400">© 2026 Khushi Tripathi</p>
        <div className="flex gap-6 text-xs font-medium text-zinc-400">
          <a href="#" className="transition-colors hover:text-white">GitHub</a>
          <a href="#" className="transition-colors hover:text-white">LinkedIn</a>
          <a href="#" className="transition-colors hover:text-white">Twitter</a>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
