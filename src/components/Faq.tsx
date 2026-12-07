import { useMemo, useState } from 'react';
import { imgIconSearch, imgIconMinus, imgIconPlus } from '../assets';
import { FAQ_ITEMS, FAQ_TOPICS, FaqTopic } from '../data/catalog';

export function Faq() {
  const [activeTopic, setActiveTopic] = useState<FaqTopic | null>('Quality & COAs');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>('faq-coas');

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return FAQ_ITEMS.filter((item) => {
      if (q) {
        return (
          item.question.toLowerCase().includes(q) ||
          item.answer.toLowerCase().includes(q) ||
          item.topic.toLowerCase().includes(q)
        );
      }
      return activeTopic ? item.topic === activeTopic : true;
    });
  }, [activeTopic, searchQuery]);

  const handleTopicClick = (topic: FaqTopic) => {
    setSearchQuery('');
    if (activeTopic === topic) {
      setActiveTopic(null);
    } else {
      setActiveTopic(topic);
      const firstInTopic = FAQ_ITEMS.find((item) => item.topic === topic);
      setExpandedId(firstInTopic ? firstInTopic.id : null);
    }
  };

  return (
    <section id="faq" className="bg-[#030b1f] w-full">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-[120px] py-16 sm:py-[80px] lg:py-[112px]">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 xl:gap-[64px] items-start w-full">
          {/* Left Topics Column */}
          <div className="flex flex-col gap-6 sm:gap-[28px] items-start w-full lg:w-[320px] xl:w-[360px] shrink-0">
            <div className="flex flex-col gap-[16px] items-start w-full">
              <span className="font-bold leading-[1.2] text-[12px] text-[#5fe1ff] tracking-[1.44px] uppercase">
                SUPPORT / FAQ
              </span>
              <h2 className="font-extrabold leading-[1.04] text-[34px] sm:text-[48px] xl:text-[56px] text-white tracking-[-1.12px]">
                Need data? Ask.
              </h2>
              <p className="font-normal leading-[1.6] text-[16px] sm:text-[18px] text-white">
                Filter by topic or search the full list.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:flex lg:flex-col gap-[8px] items-stretch w-full">
              {FAQ_TOPICS.map((topic) => {
                const isSelected = activeTopic === topic && !searchQuery.trim();
                return (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => handleTopicClick(topic)}
                    className={`cursor-pointer text-left border flex items-center px-3.5 sm:px-[18px] py-3 sm:py-[14px] rounded-[12px] w-full transition-colors ${
                      isSelected
                        ? 'bg-[rgba(95,225,255,0.12)] border-[#5fe1ff]'
                        : 'bg-transparent border-[rgba(255,255,255,0.12)] hover:border-[rgba(95,225,255,0.4)]'
                    }`}
                  >
                    <span
                      className={`font-semibold leading-[1.2] text-[13px] sm:text-[15px] ${
                        isSelected ? 'text-[#5fe1ff]' : 'text-[rgba(255,255,255,0.7)]'
                      }`}
                    >
                      {topic}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Accordion Column */}
          <div className="flex flex-1 flex-col gap-[12px] items-start w-full min-w-0">
            <div className="bg-[rgba(255,255,255,0.06)] border border-[rgba(255,255,255,0.14)] focus-within:border-[#5fe1ff] transition-colors flex gap-[12px] items-center px-4 sm:px-[20px] py-3.5 sm:py-[16px] rounded-[14px] w-full">
              <img alt="" className="block size-[18px] shrink-0" src={imgIconSearch} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search questions…"
                aria-label="Search FAQ questions"
                className="flex-1 min-w-0 bg-transparent font-normal leading-[1.6] text-[15px] sm:text-[16px] text-white placeholder:text-[rgba(255,255,255,0.5)] focus:outline-none"
              />
            </div>

            {filteredItems.length === 0 ? (
              <div className="bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.1)] px-5 sm:px-[24px] py-4 sm:py-[22px] rounded-[16px] w-full text-[rgba(255,255,255,0.65)] text-[15px]">
                No FAQ entries matched "{searchQuery}". Clear the search box to browse all topics.
              </div>
            ) : (
              filteredItems.map((item) => {
                const isExpanded = expandedId === item.id;
                return (
                  <div
                    key={item.id}
                    className={`border flex flex-col gap-[12px] items-start px-5 sm:px-[24px] py-4 sm:py-[22px] rounded-[16px] w-full transition-colors ${
                      isExpanded
                        ? 'bg-[rgba(255,255,255,0.06)] border-[rgba(95,225,255,0.5)]'
                        : 'bg-[rgba(255,255,255,0.03)] border-[rgba(255,255,255,0.1)] hover:border-[rgba(95,225,255,0.3)]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : item.id)}
                      aria-expanded={isExpanded}
                      className="cursor-pointer flex gap-[16px] items-center w-full text-left"
                    >
                      <span className="flex-1 font-bold leading-[1.25] text-[17px] sm:text-[20px] text-white tracking-[-0.1px]">
                        {item.question}
                      </span>
                      <img
                        alt=""
                        className="block size-[18px] shrink-0"
                        src={isExpanded ? imgIconMinus : imgIconPlus}
                      />
                    </button>

                    {isExpanded && (
                      <p className="font-normal leading-[1.6] text-[15px] sm:text-[16px] text-[rgba(255,255,255,0.7)] w-full">
                        {item.answer}
                      </p>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
