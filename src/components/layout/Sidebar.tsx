import React, { useState } from 'react';
import { Link, useRouter } from '../../lib/router';
import { sidebarStructure } from '../../config/navigation';
import {
  ChevronDown,
  ChevronRight,
  Code2,
  FolderTree,
  Video,
  Layers,
  Users,
  IndianRupee,
  Globe,
  Smartphone,
  TrendingUp,
  Palette,
  Clapperboard,
  Sparkles,
  Shapes,
  Share2,
  Calendar,
  Camera,
  Info,
  FileText,
  BookOpen,
  HelpCircle,
  Mail,
} from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose?: () => void;
}

const iconMap: Record<string, React.FC<{ className?: string }>> = {
  Code2,
  FolderTree,
  Video,
  Layers,
  Users,
  IndianRupee,
  Globe,
  Smartphone,
  TrendingUp,
  Palette,
  Clapperboard,
  Sparkles,
  Shapes,
  Share2,
  Calendar,
  Camera,
  Info,
  FileText,
  BookOpen,
  HelpCircle,
  Mail,
};

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const { currentPath } = useRouter();
  const [collapsedGroups, setCollapsedGroups] = useState<Record<string, boolean>>({});

  const toggleGroup = (group: string) => {
    setCollapsedGroups((prev) => ({ ...prev, [group]: !prev[group] }));
  };

  if (!isOpen) return null;

  return (
    <aside
      aria-label="Code Explorer Sidebar"
      className="w-64 bg-[#0E0E0E] border-r border-white/10 flex flex-col flex-shrink-0 select-none z-30 transition-all duration-200"
    >
      {/* Sidebar Header */}
      <div className="h-10 px-4 flex items-center justify-between border-b border-white/10 text-[11px] font-mono tracking-wider text-white/70 font-semibold bg-[#141414]">
        <span className="flex items-center gap-2 text-[#F27D26]">
          <FolderTree className="w-3.5 h-3.5" />
          <span>EXPLORER: POSTERSCRAFT</span>
        </span>
        <span className="text-[10px] text-white/40 font-mono">v2.4</span>
      </div>

      {/* Directory Tree */}
      <div className="flex-1 overflow-y-auto py-2 text-xs font-mono">
        {sidebarStructure.map((group) => {
          const isCollapsed = !!collapsedGroups[group.group];

          return (
            <div key={group.group} className="mb-2">
              <button
                type="button"
                onClick={() => toggleGroup(group.group)}
                className="w-full flex items-center gap-1.5 px-3 py-1.5 text-[10px] tracking-wider text-white/50 hover:text-white font-semibold text-left uppercase hover:bg-white/5 transition-colors"
              >
                {isCollapsed ? (
                  <ChevronRight className="w-3 h-3 text-white/40" />
                ) : (
                  <ChevronDown className="w-3 h-3 text-white/40" />
                )}
                <span>{group.group}</span>
              </button>

              {!isCollapsed && (
                <div className="mt-0.5 space-y-0.5">
                  {group.items.map((file) => {
                    const isActive =
                      file.href === '/' ? currentPath === '/' : currentPath === file.href;
                    const IconComponent = iconMap[file.icon] || FileText;

                    // Color code extensions like VS Code
                    const getExtColor = (ext?: string) => {
                      switch (ext) {
                        case 'tsx':
                        case 'ts':
                          return 'text-blue-400';
                        case 'xml':
                        case 'svg':
                          return 'text-amber-400';
                        case 'kt':
                          return 'text-purple-400';
                        case 'sql':
                          return 'text-[#F27D26]';
                        case 'fig':
                          return 'text-rose-400';
                        case 'prproj':
                          return 'text-indigo-400';
                        case 'meta':
                          return 'text-cyan-400';
                        case 'md':
                        case 'mdx':
                          return 'text-stone-300';
                        case 'yaml':
                        case 'json':
                          return 'text-emerald-400';
                        default:
                          return 'text-white/50';
                      }
                    };

                    return (
                      <Link
                        key={file.href}
                        href={file.href}
                        onClick={() => {
                          if (window.innerWidth < 1024 && onClose) onClose();
                        }}
                        className={`flex items-center justify-between px-4 py-1.5 text-xs transition-colors rounded-r ${
                          isActive
                            ? 'bg-white/10 text-[#F5F5F0] font-medium border-l-2 border-[#F27D26]'
                            : 'text-white/60 hover:text-white hover:bg-white/5 border-l-2 border-transparent'
                        }`}
                      >
                        <div className="flex items-center gap-2 truncate">
                          <IconComponent className={`w-3.5 h-3.5 flex-shrink-0 ${getExtColor(file.fileType)}`} />
                          <span className="truncate">{file.label}</span>
                        </div>
                        <span className={`text-[10px] font-mono opacity-60 ${getExtColor(file.fileType)}`}>
                          .{file.fileType}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Sidebar Quick Footer */}
      <div className="p-3 border-t border-white/10 bg-[#141414] text-[11px] text-white/50 flex items-center justify-between">
        <span className="text-white/60 flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-[#F27D26] animate-pulse"></span>
          Kolkata Studio Online
        </span>
        <span className="text-white/40 font-mono">100% TS</span>
      </div>
    </aside>
  );
};
