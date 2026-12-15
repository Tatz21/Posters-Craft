import React, { useState, useEffect } from 'react';
import { ExternalLink, Copy, Check, Download, FileCode, CheckCircle2, ShieldCheck, Cpu } from 'lucide-react';
import { getRobotsTxt, getLlmsTxt } from '../lib/machine-files';
import { generateSitemapXml } from '../lib/seo-utils';

interface MachineFileViewerPageProps {
  filePath: '/sitemap.xml' | '/robots.txt' | '/llms.txt' | string;
}

export const MachineFileViewerPage: React.FC<MachineFileViewerPageProps> = ({ filePath }) => {
  const [content, setContent] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [copied, setCopied] = useState<boolean>(false);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);

    const getFallbackContent = (path: string): string => {
      if (path.includes('robots')) return getRobotsTxt();
      if (path.includes('llms')) return getLlmsTxt();
      if (path.includes('sitemap')) return generateSitemapXml();
      return `// PostersCraft Machine File: ${path}`;
    };

    fetch(filePath)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.text();
      })
      .then((text) => {
        if (isMounted) {
          if (text && text.trim().length > 0 && !text.includes('<!DOCTYPE html>')) {
            setContent(text);
          } else {
            setContent(getFallbackContent(filePath));
          }
          setLoading(false);
        }
      })
      .catch(() => {
        if (isMounted) {
          setContent(getFallbackContent(filePath));
          setLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [filePath]);

  const handleCopy = () => {
    if (!content) return;
    navigator.clipboard.writeText(content).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleDownload = () => {
    const blob = new Blob([content], { type: filePath.endsWith('.xml') ? 'text/xml' : 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filePath.replace(/^\//, '');
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const isXml = filePath.endsWith('.xml');
  const isRobots = filePath.endsWith('robots.txt');
  const isLlms = filePath.endsWith('llms.txt');

  const lines = content.split('\n');

  return (
    <div className="py-12 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-6 rounded-2xl bg-white border border-[#D8D2C5] shadow-xl">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-[#D9381E]/10 border border-[#D9381E]/30 flex items-center justify-center shrink-0 text-[#D9381E]">
            {isXml ? <FileCode className="w-6 h-6" /> : isRobots ? <ShieldCheck className="w-6 h-6" /> : <Cpu className="w-6 h-6" />}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-mono font-bold text-[#141311] tracking-tight">
                {filePath}
              </h1>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" /> 200 OK
              </span>
            </div>
            <p className="text-xs text-[#736D63] mt-1">
              {isXml && 'Google-compliant XML URL Set containing all canonical website routes.'}
              {isRobots && 'Directives for search engine web crawlers, indexers, and autonomous agents.'}
              {isLlms && 'Structured machine context document formatted specifically for Large Language Model crawlers (Perplexity, ChatGPT, Gemini).'}
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            disabled={loading}
            className="px-3.5 py-2 rounded-lg bg-[#EDE8DC] hover:bg-[#EDE8DC] border border-[#D8D2C5] text-[#141311] text-xs font-mono flex items-center gap-1.5 transition-colors disabled:opacity-50"
            title="Copy file contents"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-[#524E46]" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>

          <button
            type="button"
            onClick={handleDownload}
            disabled={loading}
            className="px-3.5 py-2 rounded-lg bg-[#EDE8DC] hover:bg-[#EDE8DC] border border-[#D8D2C5] text-[#141311] text-xs font-mono flex items-center gap-1.5 transition-colors disabled:opacity-50"
            title="Download file"
          >
            <Download className="w-3.5 h-3.5 text-[#524E46]" />
            <span>Download</span>
          </button>

          <a
            href={filePath}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-lg bg-[#D9381E] hover:bg-[#B82B14] text-[#F6F3EC] font-semibold text-xs font-mono flex items-center gap-1.5 transition-colors"
          >
            <span>Open Raw</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Code / Content Box */}
      <div className="rounded-2xl bg-[#0C0C0C] border border-[#D8D2C5] overflow-hidden shadow-2xl">
        <div className="flex items-center justify-between px-4 py-2.5 bg-white border-b border-[#D8D2C5] text-xs font-mono text-[#736D63]">
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#D9381E]" />
            {isXml ? 'XML Document' : 'Plain Text Document'}
          </span>
          <span>{loading ? 'Fetching...' : `${lines.length} lines • ${(content.length / 1024).toFixed(1)} KB`}</span>
        </div>

        <div className="p-4 sm:p-6 overflow-x-auto max-h-[700px] overflow-y-auto font-mono text-xs leading-relaxed text-emerald-300/90 selection:bg-[#D9381E]/30">
          {loading ? (
            <div className="py-12 text-center text-[#736D63] font-mono">
              Loading {filePath}...
            </div>
          ) : (
            <pre className="whitespace-pre">
              <code>{content}</code>
            </pre>
          )}
        </div>
      </div>
    </div>
  );
};
