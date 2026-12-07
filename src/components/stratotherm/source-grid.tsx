import { ArrowUpRight, FileText } from "lucide-react";
import { SOURCES, type Source } from "@/lib/sources";

/**
 * Citation cards shared by the product, proof, markets and home pages.
 * Each card links to the publisher (DOI or archive) and, where the paper's
 * licence allows it, to a PDF hosted on this site.
 */
export default function SourceGrid({
  sources = SOURCES,
  className,
}: {
  sources?: Source[];
  className?: string;
}) {
  return (
    <div className={className ? `source-grid ${className}` : "source-grid"}>
      {sources.map((source) => (
        <article key={source.label} className="source-card">
          <h3>{source.label}</h3>
          <p>{source.detail}</p>
          <div className="source-actions">
            <a href={source.url} target="_blank" rel="noreferrer" className="source-open">
              Source <ArrowUpRight size={11} aria-hidden />
            </a>
            {source.pdf && (
              <a
                href={source.pdf}
                target="_blank"
                rel="noreferrer"
                className="source-open source-pdf"
              >
                PDF <FileText size={11} aria-hidden />
              </a>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
