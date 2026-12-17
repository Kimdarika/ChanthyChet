import { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Clock, FileSpreadsheet } from 'lucide-react';

interface ModuleRow {
  name: string;
  khmerName: string;
  corePct: string;
  oisPct: string;
  avgPct: string;
  status: string;
}

interface BranchRow {
  branch: string;
  modulesDone: string;
  moduleProgress: string;
  rolloutStatus: string;
}

interface ParsedQaSheet {
  overallCompletion: string;
  branchesTracked: string;
  modulesInProgress: string;
  modules: ModuleRow[];
  branches: BranchRow[];
}

function parseCsvLine(line: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const char = line[i];
    if (char === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (char === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += char;
    }
  }
  result.push(current.trim());
  return result;
}

function parseQaCsv(text: string): ParsedQaSheet {
  const lines = text.split(/\r?\n/).filter((l) => l.trim().length > 0);
  const rows = lines.map(parseCsvLine);

  const summaryValues = rows[2] || [];
  const overallCompletion = summaryValues[1] || '94.7%';
  const branchesTracked = summaryValues[4] || '9';
  const modulesInProgress = summaryValues[8] || '7';

  const modules: ModuleRow[] = [];
  const branches: BranchRow[] = [];

  for (let r = 7; r <= 20; r++) {
    const cols = rows[r];
    if (!cols) continue;

    if (cols[1] && cols[1] !== 'AVERAGE / SUMMARY') {
      branches.push({
        branch: cols[1],
        modulesDone: cols[3] || '',
        moduleProgress: cols[4] || '',
        rolloutStatus: cols[6] || '',
      });
    }

    if (cols[8] && cols[8] !== 'SYSTEM AVERAGE') {
      modules.push({
        name: cols[8],
        khmerName: cols[9] || '',
        corePct: cols[10] || '',
        oisPct: cols[11] || '',
        avgPct: cols[12] || '',
        status: cols[13] || '',
      });
    }
  }

  return {
    overallCompletion,
    branchesTracked,
    modulesInProgress,
    modules,
    branches,
  };
}

function StatusCell({ status }: { status: string }) {
  const lower = status.toLowerCase();
  if (lower.includes('ready') || lower.includes('near go-live')) {
    return (
      <span className="inline-flex items-center gap-1.5 text-emerald-700 dark:text-emerald-400 font-medium">
        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span className="truncate">{status}</span>
      </span>
    );
  }
  if (lower.includes('bug') || lower.includes('bottleneck')) {
    return (
      <span className="inline-flex items-center gap-1.5 text-rose-700 dark:text-rose-400 font-medium">
        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
        <span className="truncate">{status}</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-amber-700 dark:text-amber-300 font-medium">
      <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span className="truncate">{status}</span>
    </span>
  );
}

export function QaSheetPreview({
  assetUrl,
  compact = false,
}: {
  assetUrl: string;
  compact?: boolean;
}) {
  const [data, setData] = useState<ParsedQaSheet | null>(null);
  const [activeTab, setActiveTab] = useState<'modules' | 'branches'>('modules');

  useEffect(() => {
    let cancelled = false;
    fetch(assetUrl)
      .then((res) => (res.ok ? res.text() : Promise.reject(new Error('Failed'))))
      .then((text) => {
        if (!cancelled) {
          setData(parseQaCsv(text));
        }
      })
      .catch(() => {
        // Fallback handled cleanly below
      });
    return () => {
      cancelled = true;
    };
  }, [assetUrl]);

  const highlightedModules = data
    ? data.modules
        .filter(
          (m) =>
            m.status.toLowerCase().includes('bug') ||
            m.status.toLowerCase().includes('bottleneck') ||
            m.status.toLowerCase().includes('unpaid') ||
            m.status.toLowerCase().includes('permission') ||
            m.status.toLowerCase().includes('ready')
        )
        .slice(0, 6)
    : [];

  if (compact) {
    return (
      <div className="w-full h-full aspect-video bg-white dark:bg-[#0B1324] text-heading dark:text-[#F8FAFC] flex flex-col justify-between p-3.5 sm:p-4 select-none overflow-hidden">
        {/* Sheet Header */}
        <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-border-subtle dark:border-[#1E3156]">
          <div className="flex items-center gap-2 min-w-0">
            <FileSpreadsheet
              className="w-4 h-4 text-light-primary dark:text-[#60A5FA] shrink-0"
              aria-hidden="true"
            />
            <span className="font-headline text-label-md text-heading dark:text-white truncate">
              QA Verification &amp; Bug Log
            </span>
          </div>
          <div className="flex items-center gap-2 font-label text-label-sm tabular-nums text-body-text dark:text-[#94A3B8] shrink-0">
            <span>{data?.overallCompletion ?? '94.7%'} pass</span>
            <span aria-hidden="true">·</span>
            <span>{data?.branchesTracked ?? '9'} branches</span>
          </div>
        </div>

        {/* Compact Verification Rows */}
        <div className="flex-1 flex flex-col justify-center overflow-hidden">
          <div className="grid grid-cols-12 gap-2 py-1.5 border-b border-border-subtle dark:border-[#1E3156] font-label text-[11px] text-body-text dark:text-[#94A3B8]">
            <span className="col-span-5">Module</span>
            <span className="col-span-2 text-right">Core</span>
            <span className="col-span-5 text-right">QA Findings</span>
          </div>
          {(highlightedModules.length > 0
            ? highlightedModules
            : [
                {
                  name: 'Certificate',
                  corePct: '90.0%',
                  status: 'Text overlapping bug',
                },
                {
                  name: 'Examinations',
                  corePct: '70.0%',
                  status: 'Major Bottleneck (70%)',
                },
                {
                  name: 'Payment Process',
                  corePct: '90.0%',
                  status: 'Unpaid tracking check',
                },
                {
                  name: 'Users',
                  corePct: '90.0%',
                  status: 'Permission order',
                },
                {
                  name: 'Dashboard',
                  corePct: '100.0%',
                  status: 'Ready',
                },
              ]
          )
            .slice(0, 5)
            .map((row) => (
              <div
                key={row.name}
                className="grid grid-cols-12 gap-2 py-1.5 border-b border-border-subtle/60 dark:border-[#1E3156]/70 items-center text-[12px]"
              >
                <span className="col-span-5 font-medium text-heading dark:text-[#E2E8F0] truncate">
                  {row.name}
                </span>
                <span className="col-span-2 text-right tabular-nums text-body-text dark:text-[#94A3B8]">
                  {row.corePct}
                </span>
                <div className="col-span-5 flex justify-end min-w-0">
                  <StatusCell status={row.status} />
                </div>
              </div>
            ))}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-white dark:bg-[#0B1324] text-heading dark:text-[#F8FAFC] flex flex-col">
      {/* Top Summary & Tab Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 border-b border-border-subtle dark:border-[#1E3156]">
        <div className="flex flex-wrap items-center gap-3 font-label text-label-sm tabular-nums text-body-text dark:text-[#CBD5E1]">
          <span className="font-semibold text-heading dark:text-white">
            System Completion: {data?.overallCompletion ?? '94.7%'}
          </span>
          <span aria-hidden="true">·</span>
          <span>Branches Tracked: {data?.branchesTracked ?? '9'}</span>
          <span aria-hidden="true">·</span>
          <span>In Progress: {data?.modulesInProgress ?? '7'}</span>
        </div>

        <div
          role="tablist"
          aria-label="QA sheet sections"
          className="inline-flex items-center gap-1 p-1 rounded-lg bg-page-bg dark:bg-[#152444] border border-border-subtle dark:border-[#243B6B] self-start"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'modules'}
            onClick={() => setActiveTab('modules')}
            className={`px-3 py-1 rounded-md font-label text-label-sm whitespace-nowrap transition-colors ${
              activeTab === 'modules'
                ? 'bg-light-primary dark:bg-[#3B82F6] text-white'
                : 'text-body-text dark:text-[#CBD5E1] hover:text-heading dark:hover:text-white'
            }`}
          >
            Module QA Log ({data?.modules.length ?? 14})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'branches'}
            onClick={() => setActiveTab('branches')}
            className={`px-3 py-1 rounded-md font-label text-label-sm whitespace-nowrap transition-colors ${
              activeTab === 'branches'
                ? 'bg-light-primary dark:bg-[#3B82F6] text-white'
                : 'text-body-text dark:text-[#CBD5E1] hover:text-heading dark:hover:text-white'
            }`}
          >
            School Branches ({data?.branches.length ?? 9})
          </button>
        </div>
      </div>

      {/* Scrollable Data Table */}
      <div className="max-h-[54vh] overflow-auto">
        {activeTab === 'modules' ? (
          <table className="w-full text-left border-collapse text-body-sm">
            <thead className="sticky top-0 bg-page-bg dark:bg-[#152444] border-b border-border-subtle dark:border-[#243B6B] font-label text-label-sm text-body-text dark:text-[#94A3B8]">
              <tr>
                <th className="py-2.5 px-4">Module</th>
                <th className="py-2.5 px-4 text-right">Core %</th>
                <th className="py-2.5 px-4 text-right">OIS %</th>
                <th className="py-2.5 px-4 text-right">Avg %</th>
                <th className="py-2.5 px-4">Bottleneck / QA Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle/70 dark:divide-[#1E3156]">
              {(data?.modules ?? []).map((mod) => (
                <tr
                  key={mod.name}
                  className="hover:bg-page-bg/60 dark:hover:bg-[#132245]/60"
                >
                  <td className="py-2.5 px-4 font-medium text-heading dark:text-white">
                    {mod.name}
                  </td>
                  <td className="py-2.5 px-4 text-right tabular-nums text-body-text dark:text-[#CBD5E1]">
                    {mod.corePct}
                  </td>
                  <td className="py-2.5 px-4 text-right tabular-nums text-body-text dark:text-[#CBD5E1]">
                    {mod.oisPct}
                  </td>
                  <td className="py-2.5 px-4 text-right tabular-nums text-body-text dark:text-[#CBD5E1]">
                    {mod.avgPct}
                  </td>
                  <td className="py-2.5 px-4">
                    <StatusCell status={mod.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <table className="w-full text-left border-collapse text-body-sm">
            <thead className="sticky top-0 bg-page-bg dark:bg-[#152444] border-b border-border-subtle dark:border-[#243B6B] font-label text-label-sm text-body-text dark:text-[#94A3B8]">
              <tr>
                <th className="py-2.5 px-4">School Branch</th>
                <th className="py-2.5 px-4 text-right">Modules Done</th>
                <th className="py-2.5 px-4 text-right">Progress</th>
                <th className="py-2.5 px-4">Rollout Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-subtle/70 dark:divide-[#1E3156]">
              {(data?.branches ?? []).map((br) => (
                <tr
                  key={br.branch}
                  className="hover:bg-page-bg/60 dark:hover:bg-[#132245]/60"
                >
                  <td className="py-2.5 px-4 font-medium text-heading dark:text-white">
                    {br.branch}
                  </td>
                  <td className="py-2.5 px-4 text-right tabular-nums text-body-text dark:text-[#CBD5E1]">
                    {br.modulesDone}
                  </td>
                  <td className="py-2.5 px-4 text-right tabular-nums text-body-text dark:text-[#CBD5E1]">
                    {br.moduleProgress}
                  </td>
                  <td className="py-2.5 px-4">
                    <StatusCell status={br.rolloutStatus} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
