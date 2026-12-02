import React from 'react';
import { AcademicDoc } from '../data/portfolioData';
import { FileText, ExternalLink } from 'lucide-react';

interface DocsSectionProps {
  documents: AcademicDoc[];
  onOpenCustomizer?: () => void;
}

export const DocsSection: React.FC<DocsSectionProps> = ({ documents }) => {

  const getFileBadge = (type: string) => {
    switch (type) {
      case 'PDF':
        return <span className="text-[10px] font-mono font-medium px-1.5 py-0.5 rounded bg-[#FFEBEE] text-[#C62828] border border-[#FFCDD2]">PDF</span>;
      case 'Drive':
        return <span className="text-[10px] font-mono font-medium px-1.5 py-0.5 rounded bg-[#E8F0FE] text-[#1967D2] border border-[#D2E3FC]">Drive</span>;
      case 'Notion':
        return <span className="text-[10px] font-mono font-medium px-1.5 py-0.5 rounded bg-[#F7F6F3] text-[#37352F] border border-[#E9E9E7]">Notion</span>;
      case 'GitHub':
        return <span className="text-[10px] font-mono font-medium px-1.5 py-0.5 rounded bg-[#F1F1EF] text-[#24292F] border border-[#D0D7DE]">GitHub</span>;
      default:
        return <span className="text-[10px] font-mono font-medium px-1.5 py-0.5 rounded bg-[#F7F6F3] text-[#787774] border border-[#E9E9E7]">{type}</span>;
    }
  };

  return (
    <section id="documentos" className="mb-12 scroll-mt-16">
      <div className="mb-4">
        <div className="flex items-center gap-2">
          <h2 className="text-lg font-bold text-[#37352F] tracking-tight">
            Documentación y archivos
          </h2>
        </div>
      </div>

      {/* Notion Files List */}
      <div className="border border-[#E9E9E7] rounded-lg divide-y divide-[#E9E9E7] bg-white overflow-hidden">
        {documents.map(doc => (
          <div
            key={doc.id}
            className="p-3.5 sm:p-4 hover:bg-[#FBFBFA] transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
          >
            <div className="flex items-start gap-3 min-w-0">
              <div className="p-2 bg-[#F7F6F3] rounded text-[#787774] shrink-0 mt-0.5">
                <FileText className="w-4 h-4 text-[#37352F]" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2 flex-wrap mb-1">
                  <h3 className="text-xs sm:text-sm font-semibold text-[#37352F] truncate">
                    {doc.title}
                  </h3>
                  {getFileBadge(doc.fileType)}
                  {doc.isDemo && (
                    <span className="text-[10px] text-[#8C6D1F] bg-[#FFF9E6] px-1.5 py-0.2 rounded border border-[#F3E7BE]">
                      Ejemplo
                    </span>
                  )}
                </div>
                <p className="text-xs text-[#5A5852] leading-relaxed line-clamp-2 mb-1.5">
                  {doc.description}
                </p>
                <div className="flex items-center gap-2 text-[11px] text-[#787774]">
                  <span>{doc.category}</span>
                  <span>·</span>
                  <span>Actualizado: {doc.lastUpdated}</span>
                </div>
              </div>
            </div>

            {/* Action button */}
            <div className="self-end sm:self-center shrink-0">
              <a
                href={doc.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#37352F] bg-[#F7F6F3] hover:bg-[#EAEAEA] border border-[#E9E9E7] rounded transition-colors"
              >
                <span>Abrir archivo</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#787774]" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
