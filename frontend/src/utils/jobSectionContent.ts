// ACF content may already include the heading supplied by the React template.
// Remove only a matching standalone heading at the start, preserving the body.
export function jobSectionContent(html: string, heading: string, omitTrailingNote = false): string {
  const normalize = (text: string) => text
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;|&#160;|&#x0*a0;/gi, " ")
    .replace(/\s*\(optional\)/gi, "")
    .replace(/[\s:]+$/g, "")
    .trim()
    .toLowerCase();

  const first = html.match(/^\s*<(p|h[1-6]|strong|b)\b[^>]*>([\s\S]*?)<\/\1>\s*(?:<br\s*\/?>\s*)*/i);
  const content = first && normalize(first[2]) === normalize(heading)
    ? html.slice(first[0].length)
    : html;

  // Older ACF content can end Qualifications with the next section's label.
  // Remove only a standalone trailing label, never an actual note paragraph.
  return omitTrailingNote
    ? content.replace(/<(p|h[1-6]|strong|b)\b[^>]*>\s*(?:<(?:strong|b|span)\b[^>]*>\s*)*Note\s*:?\s*(?:<\/(?:strong|b|span)>\s*)*<\/\1>\s*$/i, "")
    : content;
}
