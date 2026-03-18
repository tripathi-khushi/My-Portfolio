import { motion } from 'framer-motion';

const Blogs = () => {
  const posts = [
    {
      title: "From Chaos to Clarity: Structuring Large React Codebases",
      date: "Mar 15, 2026",
      readTime: "5 min read",
      excerpt: "Exploring architectural patterns that help scale React applications beyond the initial prototype phase.",
      tags: ["React", "Architecture"]
    },
    {
      title: "The Subtle Art of Micro-interactions in UI Design",
      date: "Feb 28, 2026",
      readTime: "4 min read",
      excerpt: "How small, purposeful animations can drastically improve perceived performance and user satisfaction.",
      tags: ["UX", "Animation"]
    },
    {
      title: "Serverless at Scale: Lessons Learned from AWS Lambda",
      date: "Jan 10, 2026",
      readTime: "8 min read",
      excerpt: "Navigating cold starts, connection pooling, and cost optimization when building serverless backends.",
      tags: ["AWS", "Backend"]
    }
  ];

  return (
    <section className="py-20 px-6 md:px-10 md:py-28 border-t border-border">
      <div className="max-w-[1280px] mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] as any }}
          className="text-2xl md:text-3xl font-display font-bold text-foreground mb-12"
        >
          Professional <em className="font-display italic">Insights</em>
        </motion.h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post, i) => (
            <motion.article
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: i * 0.12, ease: [0.23, 1, 0.32, 1] as any }}
              className="group flex flex-col justify-between p-6 border border-border rounded-xl hover:border-foreground/20 hover:shadow-lg transition-all duration-300 cursor-pointer"
            >
              <div>
                <div className="flex gap-2 mb-4">
                  {post.tags.map(tag => (
                    <span key={tag} className="text-[10px] font-bold uppercase tracking-widest text-muted">{tag}</span>
                  ))}
                </div>
                <h3 className="text-base font-bold font-display text-foreground leading-snug mb-3 group-hover:text-accent transition-colors">
                  {post.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed mb-6">
                  {post.excerpt}
                </p>
              </div>
              <div className="border-t border-border pt-4 flex justify-between items-center text-xs font-medium text-muted">
                <span>{post.date} · {post.readTime}</span>
                <span className="flex items-center gap-1 text-foreground group-hover:text-accent transition-colors">
                  Read
                  <svg className="w-3 h-3 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                </span>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Blogs;
