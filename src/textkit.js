/**
 * Turn free text into a URL-safe slug.
 * "Hello, World!" -> "hello-world"
 */
export function slugify(value) {
  return String(value)
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Shorten text to at most `max` characters.
 * Longer values end with an ellipsis when there is room for one.
 */
export function truncate(value, max) {
  const text = String(value);
  const limit = Number(max);

  if (!Number.isInteger(limit) || limit < 0) {
    throw new TypeError("max must be a non-negative integer");
  }

  if (text.length <= limit) {
    return text;
  }

  if (limit <= 1) {
    return text.slice(0, limit);
  }

  return `${text.slice(0, limit - 1)}…`;
}

/**
 * Count words separated by whitespace.
 */
export function wordCount(value) {
  const text = String(value).trim();
  if (text === "") {
    return 0;
  }
  return text.split(/\s+/).length;
}
