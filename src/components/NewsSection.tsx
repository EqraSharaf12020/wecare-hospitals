import React from 'react';
import { Calendar, Clock, ArrowUpRight, BookOpen } from 'lucide-react';
import { LATEST_NEWS } from '../data';

export const NewsSection: React.FC = () => {
  return (
    <section id="news" className="py-20 lg:py-32 bg-slate-50 border-t border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="space-y-4 max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-teal-600 bg-teal-50 px-3.5 py-1.5 rounded-full border border-teal-200/60 inline-block">
              Medical Journal
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight font-sans">
              Latest Health News & Research
            </h2>
            <p className="text-slate-600 text-lg">
              Stay informed on cutting-edge clinical breakthroughs, wellness guidance from our physicians, and hospital updates.
            </p>
          </div>
          <a
            href="#news"
            className="inline-flex items-center gap-2 bg-white hover:bg-slate-100 text-slate-900 font-semibold px-6 py-3.5 rounded-full text-sm border border-slate-200 shadow-xs transition-all shrink-0 active:scale-95"
          >
            <BookOpen className="w-4 h-4 text-teal-600" />
            <span>View All Publications</span>
          </a>
        </div>

        {/* News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {LATEST_NEWS.map((news) => (
            <article
              key={news.id}
              className="bg-white rounded-3xl overflow-hidden shadow-xs border border-slate-200/80 hover:shadow-xl hover:border-teal-300 transition-all duration-300 flex flex-col group cursor-pointer"
            >
              {/* Thumbnail Container */}
              <div className="relative h-56 overflow-hidden bg-slate-100">
                <img
                  src={news.image}
                  alt={news.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                  {news.category}
                </div>
              </div>

              {/* Content Body */}
              <div className="p-8 flex flex-col flex-1 justify-between space-y-6">
                <div className="space-y-3">
                  <div className="flex items-center gap-4 text-xs font-medium text-slate-400">
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{news.date}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" />
                      <span>{news.readTime}</span>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-teal-600 transition-colors leading-snug">
                    {news.title}
                  </h3>

                  <p className="text-slate-600 text-sm leading-relaxed line-clamp-3">
                    {news.summary}
                  </p>
                </div>

                {/* Read More Link */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-sm font-bold text-teal-600 group-hover:text-teal-700">
                  <span>Read Full Article</span>
                  <div className="w-8 h-8 rounded-full bg-teal-50 flex items-center justify-center group-hover:bg-teal-600 group-hover:text-white transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
};
