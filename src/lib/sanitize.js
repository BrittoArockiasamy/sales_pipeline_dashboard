// /lib/sanitize.js
export function sanitizeAccountName(name) {
  return name.replace(/[^\w\-]/g, '_');
}
