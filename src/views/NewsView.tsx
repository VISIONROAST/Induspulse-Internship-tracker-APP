import React, { useState } from 'react';
import { Newspaper, ExternalLink, Search, Sparkles } from 'lucide-react';
import { NewsItem } from '../types';

interface NewsViewProps {
  news: NewsItem[];
}

export const NewsView: React.FC<NewsViewProps> = ({ news }) => {
  const [search, setSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState('all');

  const categories = [
    'All',
    'Manufacturing',
    'Industry 4.0',
    'Robotics',
    'Automation',
    'IoT',
    'AI in Manufacturing',
    'Supply Chain',
    'EV & Battery',
    'Semiconductors',
  ];

  let list = news;
  if (selectedCat !== 'all') {
    list = list.filter((n) => n.category.toLowerCase() === selectedCat.toLowerCase());
  }

  if (search) {
    const q = search.toLowerCase();
    list = list.filter(
      (n) =>
        n.headline.toLowerCase().includes(q) ||
        n.source.toLowerCase().includes(q) ||
        n.shortAiSummary.toLowerCase().includes(q)
    );
  }

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5 mb-1.5">
              <div className="w-10 h-10 rounded-xl bg-orange-500 text-white flex items-center justify-center shadow-xs">
                <Newspaper className="w-5 h-5" />
              </div>
              <h1 className="text-xl font-bold text-slate-900">
                Industry 4.0 & Smart Manufacturing News
              </h1>
            </div>
            <p className="text-xs text-slate-600">
              Curated global industrial technology news analyzed with engineering impact assessments.
            </p>
          </div>

          <div className="text-right text-xs text-slate-600">
            <span className="text-orange-600 font-bold text-lg">{list.length}</span> Articles Available
          </div>
        </div>

        {/* Filter bar */}
        <div className="mt-5 pt-4 border-t border-slate-100 flex flex-col md:flex-row items-center gap-3 text-xs">
          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search manufacturing news, topics..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-slate-900 placeholder-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 text-xs"
            />
          </div>

          <div className="flex flex-wrap gap-1.5 w-full md:w-auto overflow-x-auto">
            {categories.slice(0, 7).map((c) => (
              <button
                key={c}
                onClick={() => setSelectedCat(c.toLowerCase())}
                className={`px-3 py-1.5 rounded-lg font-medium transition ${
                  selectedCat === c.toLowerCase()
                    ? 'bg-orange-500 text-white shadow-xs'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* News Stream */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {list.map((item) => (
          <div
            key={item.id}
            className="bg-white border border-slate-200 hover:border-orange-300 rounded-2xl p-5 shadow-xs transition flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="px-2 py-0.5 rounded-md bg-orange-50 text-orange-800 border border-orange-200 font-semibold">
                  {item.category}
                </span>
                <span className="text-slate-500 font-medium">{item.source}</span>
              </div>

              <h3 className="text-base font-bold text-slate-900 hover:text-orange-600 leading-snug">
                <a href={item.sourceUrl} target="_blank" rel="noopener noreferrer">
                  {item.headline}
                </a>
              </h3>

              {/* Summary */}
              <p className="mt-3 text-xs text-slate-600 leading-relaxed font-sans">
                {item.shortAiSummary}
              </p>

              {/* Why It Matters for Industrial Engineers */}
              {item.whyItMatters && (
                <div className="mt-3 p-3 bg-orange-50/70 border border-orange-200/80 rounded-xl text-xs">
                  <div className="flex items-center gap-1.5 text-orange-900 font-semibold mb-1">
                    <Sparkles className="w-3.5 h-3.5 text-orange-500" />
                    <span>Why It Matters for Engineers:</span>
                  </div>
                  <p className="text-slate-700 text-xs leading-relaxed font-sans">
                    {item.whyItMatters}
                  </p>
                </div>
              )}
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
              <span className="text-slate-400 text-xs">
                {new Date(item.publishedAt).toLocaleDateString()}
              </span>

              <a
                href={item.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-orange-50 text-slate-800 hover:text-orange-600 font-medium transition"
              >
                <span>Read Full Coverage</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
