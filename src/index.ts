/**
 * Open Graph Generator
 * Generate Open Graph meta tags
 *
 * Online tool: https://devtools.at/tools/open-graph-generator
 *
 * @packageDocumentation
 */

function escapeHtml(text: string): string {
  const htmlEntities: Record<string, string> = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  };
  return text.replace(/[&<>"']/g, (char) => htmlEntities[char] || char);
}

// Export for convenience
export default { encode, decode };
