import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { cn } from "@/lib/utils";
import { extractMarkdownHeadings } from "@/lib/markdown-headings";

export function MarkdownContent({
  content,
  className,
  idPrefix,
}: {
  content: string;
  className?: string;
  idPrefix?: string;
}) {
  const headings = extractMarkdownHeadings(content, idPrefix);
  const headingIdsByLine = new Map(headings.map((heading) => [heading.line, heading.id]));

  return (
    <div className={cn("markdown-content", className)}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h2: ({ children, node, ...props }) => {
            const line = node?.position?.start.line;
            const id = line ? headingIdsByLine.get(line) : undefined;
            return <h2 {...props} id={id}>{children}</h2>;
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
