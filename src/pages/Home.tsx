import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, BookOpen, Clock, Hexagon } from 'lucide-react';
import PostCard from '../components/PostCard';
import { useQuery } from '@tanstack/react-query';
import { api } from '../lib/api';
import type { Post } from '../types';

export default function Home() {
  const { data: posts, isLoading } = useQuery<Post[]>({
    queryKey: ['posts', 'home'],
    queryFn: async () => {
      const { data } = await api.get('/posts');
      return data;
    }
  });

  const trendingPosts = posts?.slice(0, 3);
  const featuredPost = posts?.[0];

  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-40 pb-20 overflow-hidden">
         {/* Background Ornaments */}
         <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-emerald-500/20 rounded-full blur-[100px] pointer-events-none mix-blend-multiply dark:mix-blend-screen" />
         <div className="absolute bottom-0 left-10 w-[400px] h-[400px] bg-teal-400/20 rounded-full blur-[100px] pointer-events-none mix-blend-multiply dark:mix-blend-screen" />

         <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center relative z-10">
           <motion.div
             initial={{ opacity: 0, x: -30 }}
             animate={{ opacity: 1, x: 0 }}
             transition={{ duration: 0.8, ease: "easeOut" }}
             className="space-y-8"
           >
             <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 text-emerald-600 text-sm font-bold border border-emerald-100 dark:bg-emerald-500/10 dark:border-emerald-500/20 dark:text-emerald-400 shadow-sm">
               <Sparkles className="w-4 h-4" />
               <span className="uppercase tracking-wider text-xs">The New Standard</span>
             </div>
             
             <h1 className="text-5xl lg:text-7xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.1]">
               Ideas that <br className="hidden lg:block"/>
               <span className="text-gradient">shape the future.</span>
             </h1>
             
             <p className="text-xl text-slate-600 dark:text-slate-300 max-w-xl leading-relaxed">
               A premium reading experience designed for focus. Discover insights, stories, and expertise from world-class creators.
             </p>
             
             <div className="flex flex-wrap items-center gap-4 pt-4">
                <Link to="/blog" className="inline-flex items-center justify-center gap-2 rounded-full bg-slate-900 px-8 py-4 text-base font-semibold text-white hover:bg-emerald-500 transition-all hover:shadow-lg hover:shadow-emerald-500/30 dark:bg-white dark:text-slate-900 dark:hover:bg-emerald-400 hover:-translate-y-0.5">
                   Start Reading <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/about" className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-slate-700 dark:text-slate-200 hover:text-emerald-500 transition-colors">
                   Our Story
                </Link>
             </div>
           </motion.div>

           <motion.div
             initial={{ opacity: 0, scale: 0.95, y: 30 }}
             animate={{ opacity: 1, scale: 1, y: 0 }}
             transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
             className="relative lg:h-[600px] flex items-center justify-center"
           >
              {/* Floating Featured Article Card */}
              <div className="relative w-full max-w-md mx-auto aspect-[4/5] rounded-[2.5rem] p-4 glass-card border border-white/40 dark:border-white/10 shadow-2xl overflow-hidden group">
                 <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent z-10 rounded-[2.5rem]" />
                 <img 
                    src={featuredPost?.featured_image || "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop"} 
                    alt="Featured" 
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 rounded-[2.5rem]"
                 />
                 <div className="absolute inset-x-0 bottom-0 z-20 p-8 flex flex-col justify-end h-full">
                    <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-bold text-white mb-4 w-fit border border-white/20">
                       {featuredPost?.category?.name || "Featured"}
                    </span>
                    <h3 className="text-2xl font-bold text-white mb-3 leading-snug">
                       {featuredPost?.title || "The Evolution of Minimalist Interface Design"}
                    </h3>
                    <div className="flex items-center gap-4 text-white/80 text-sm font-medium">
                       <span className="flex items-center gap-1"><BookOpen className="w-4 h-4" /> 5 min read</span>
                    </div>
                 </div>
              </div>
              
              {/* Decorative Floating Element */}
              <motion.div 
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-6 -left-6 z-30 glass-card p-4 rounded-2xl border border-white/40 shadow-xl flex items-center gap-3 w-48"
              >
                <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center shrink-0">
                   <Clock className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                   <p className="text-xs font-bold text-slate-500 uppercase">Daily Update</p>
                   <p className="text-sm font-bold text-slate-900 dark:text-white">New insights added</p>
                </div>
              </motion.div>
           </motion.div>
         </div>
      </section>

      {/* Discover Section */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 border-t border-slate-200 dark:border-white/10">
         <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div className="max-w-2xl">
               <h2 className="text-4xl font-extrabold tracking-tight mb-4">Trending Now</h2>
               <p className="text-lg text-slate-600 dark:text-slate-300">
                  Explore the most engaging thoughts, tutorials, and stories handpicked for you.
               </p>
            </div>
            <Link to="/blog" className="shrink-0 text-emerald-500 hover:text-emerald-600 font-bold flex items-center gap-1 group transition-colors">
              View all <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
         </div>

         {isLoading ? (
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="glass-card overflow-hidden">
                     <div className="h-56 bg-slate-200 dark:bg-slate-800 w-full animate-pulse"></div>
                     <div className="p-6 space-y-4">
                        <div className="w-20 h-5 bg-emerald-100 rounded animate-pulse"></div>
                        <div className="w-full h-8 bg-slate-200 rounded animate-pulse"></div>
                        <div className="w-2/3 h-8 bg-slate-200 rounded animate-pulse"></div>
                     </div>
                  </div>
                ))}
            </div>
         ) : (
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {trendingPosts?.map((post) => (
                  <PostCard key={post.id} post={post} />
                ))}
             </div>
         )}
      </section>

      {/* Newsletter */}
      <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
         <div className="glass-card p-12 md:p-20 text-center relative overflow-hidden rounded-[3rem] border border-emerald-500/20">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/10 via-transparent to-transparent pointer-events-none"></div>
            <Hexagon className="w-16 h-16 text-emerald-500 mx-auto mb-8 opacity-80" />
            <h2 className="text-4xl md:text-5xl font-extrabold mb-6 relative z-10 tracking-tight">Stay ahead of the curve</h2>
            <p className="text-lg text-slate-600 dark:text-slate-300 mb-10 max-w-xl mx-auto relative z-10">
              Get the latest premium articles delivered beautifully straight into your inbox. No spam, just pure signal.
            </p>
            <form className="flex flex-col sm:flex-row max-w-lg mx-auto gap-3 relative z-10" onSubmit={(e) => e.preventDefault()}>
               <input type="email" placeholder="Email address" className="glass-input flex-1 px-6 py-4 text-base rounded-2xl border-slate-200 dark:border-slate-700" />
               <button type="submit" className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-emerald-500 transition-colors shrink-0 shadow-lg shadow-emerald-500/10">
                 Subscribe
               </button>
            </form>
         </div>
      </section>
    </div>
  );
}
