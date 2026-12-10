export type MarkdownHeading = {
  id: string;
  title: string;
  line: number;
};

function stripInlineMarkdown(value: string): string {
  return value
    .replace(/!\[([^\]]*)\]\([^)]+\)/g, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/<\/?[^>]+>/g, "")
    .replace(/[*_~]/g, "")
    .trim();
}

function headingSlug(value: string): string {
  return value
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, "")
    .trim()
    .replace(/\s+/g, "-") || "section";
}

export function extractMarkdownHeadings(markdown: string, prefix = ""): MarkdownHeading[] {
  const headings: MarkdownHeading[] = [];
  const counts = new Map<string, number>();
  let fenced = false;
  let fenceMarker = "";
  let lineNumber = 0;

  for (const line of markdown.split(/\r?\n/)) {
    lineNumber += 1;
    const fence = /^\s{0,3}(```+|~~~+)/.exec(line);
    if (fence) {
      if (!fenced) {
        fenced = true;
        fenceMarker = fence[1][0];
      } else if (fence[1][0] === fenceMarker) {
        fenced = false;
      }
      continue;
    }
    if (fenced) continue;

    const match = /^\s{0,3}##\s+(?!#)(.+?)\s*#*\s*$/.exec(line);
    if (!match) continue;

    const title = stripInlineMarkdown(match[1]);
    if (!title) continue;

    const slug = headingSlug(title);
    const count = counts.get(slug) ?? 0;
    counts.set(slug, count + 1);
    headings.push({
      id: `${prefix ? `${prefix}-` : ""}${slug}${count > 0 ? `-${count}` : ""}`,
      title,
      line: lineNumber,
    });
  }

  return headings;
}
