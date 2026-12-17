import { Link } from "react-router-dom";
import { useContentStore } from "../store/zustand/useContentStore";
import { FaBookOpen, FaLaptopCode, FaLock, FaPlus, FaTrash } from "react-icons/fa";
import { FiClock, FiActivity } from "react-icons/fi";

export default function StatusWidget() {
  const { status, dailyUpdates, isAuthenticated, deleteDailyUpdate } = useContentStore();

  return (
    <aside className="w-full lg:w-[380px] xl:w-[430px] 2xl:w-[460px] shrink-0 space-y-7 lg:sticky lg:top-24">
      {/* 1. Building & Researching Widget */}
      <div className="border border-gray-200 rounded-xl p-6 sm:p-7 bg-white shadow-sm hover:shadow-md transition-all">
        <div className="flex items-center justify-between border-b border-gray-100 pb-3 mb-4">
          <div className="flex items-center gap-2 text-xs sm:text-[13px] font-bold uppercase tracking-wider text-[#F15A23]">
            <FaLaptopCode size={14} />
            <span>{status.activeStatus || "Building & Researching"}</span>
          </div>
          <Link
            to="/projects"
            className="text-xs font-semibold text-[#777777] hover:text-[#F15A23] transition-colors"
          >
            Projects →
          </Link>
        </div>

        <h3 className="text-lg sm:text-xl font-bold text-[#222222] mb-2 leading-snug">
          {status.buildingTitle}
        </h3>
        <p className="text-[13.5px] text-[#555555] leading-relaxed mb-4">
          {status.buildingDesc}
        </p>

        {status.researchTopic && (
          <div className="bg-[#f9fafb] border-l-4 border-[#F15A23] p-3.5 rounded-r-lg text-[13px] text-[#333333] mb-4 leading-relaxed">
            <strong className="text-[#F15A23] block text-xs uppercase tracking-wider mb-1 font-bold">
              Current Research Focus:
            </strong>
            {status.researchTopic}
          </div>
        )}

        {status.metricBadge && (
          <div className="pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-[#666666]">
            <span>Production Scale</span>
            <span className="font-bold text-[#222222] bg-gray-100 px-3 py-1 rounded-md text-xs">
              {status.metricBadge}
            </span>
          </div>
        )}
      </div>

      {/* 2. Currently Reading Widget */}
      <div className="border border-gray-200 rounded-xl p-6 sm:p-7 bg-white shadow-sm hover:shadow-md transition-all">
        <div className="flex items-center justify-between border-b border-gray-100 pb-3 mb-4">
          <div className="flex items-center gap-2 text-xs sm:text-[13px] font-bold uppercase tracking-wider text-[#F15A23]">
            <FaBookOpen size={14} />
            <span>Currently Reading</span>
          </div>
          <Link
            to="/bookshelf"
            className="text-xs font-semibold text-[#777777] hover:text-[#F15A23] transition-colors"
          >
            All Books →
          </Link>
        </div>

        <div className="flex items-start gap-4">
          {status.readingCover && (
            <div className="w-20 sm:w-24 h-28 sm:h-34 shrink-0 rounded-md overflow-hidden border border-gray-200 shadow-sm bg-gray-50">
              <img
                src={status.readingCover}
                alt={status.readingTitle}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            </div>
          )}
          <div className="flex-1 min-w-0">
            <h4 className="text-base sm:text-lg font-bold text-[#222222] leading-snug mb-1">
              {status.readingTitle}
            </h4>
            <p className="text-xs font-semibold text-[#666666] mb-2.5">
              By {status.readingAuthor}
            </p>
            <p className="text-xs sm:text-[13px] text-[#4a4a4a] leading-relaxed italic bg-gray-50 p-3 rounded-lg border border-gray-100">
              "{status.readingNote}"
            </p>
          </div>
        </div>
      </div>

      {/* 3. Daily Dispatch / Micro-Logs Stream */}
      <div className="border border-gray-200 rounded-xl p-6 sm:p-7 bg-[#fafbfc] shadow-sm">
        <div className="flex items-center justify-between border-b border-gray-200 pb-3 mb-4">
          <div className="flex items-center gap-2 text-xs sm:text-[13px] font-bold uppercase tracking-wider text-[#333333]">
            <FiActivity className="text-[#F15A23] text-base" />
            <span>Daily Dispatch</span>
          </div>
          {isAuthenticated ? (
            <Link
              to="/admin"
              className="text-xs font-bold text-[#F15A23] hover:underline flex items-center gap-1.5"
            >
              <FaPlus size={10} /> Post Update
            </Link>
          ) : (
            <span className="text-xs font-mono text-gray-400">Live Logs</span>
          )}
        </div>

        <div className="space-y-4">
          {dailyUpdates.slice(0, 4).map((item) => (
            <div
              key={item.id}
              className="group border-b border-gray-200/70 last:border-b-0 pb-4 last:pb-0"
            >
              <div className="flex items-center justify-between text-xs text-[#777777] mb-1.5">
                <span className="flex items-center gap-1.5 font-medium">
                  <FiClock size={11} className="text-[#F15A23]" />
                  {item.date}
                </span>
                <div className="flex items-center gap-2">
                  {item.tag && (
                    <span className="bg-white border border-gray-200 text-[#555555] px-2 py-0.5 rounded text-[10.5px] font-mono">
                      {item.tag}
                    </span>
                  )}
                  {isAuthenticated && (
                    <button
                      onClick={() => deleteDailyUpdate(item.id)}
                      className="text-red-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity ml-1"
                      title="Delete log"
                    >
                      <FaTrash size={11} />
                    </button>
                  )}
                </div>
              </div>
              <p className="text-[13.5px] text-[#3e3e3e] leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Discreet Admin Portal Link */}
      <div className="pt-1 text-right">
        <Link
          to="/admin"
          className="inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-[#F15A23] transition-colors"
          title="Admin Publishing Portal"
        >
          <FaLock size={11} />
          <span>{isAuthenticated ? "Admin Dashboard (Logged In)" : "Admin Portal"}</span>
        </Link>
      </div>
    </aside>
  );
}

