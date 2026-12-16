// In a file of its own because the server colours it, and publishing.tsx is
// a client component.

/**
 * The paper as data, to show on a site of your own. Short lines, as it
 * opens in a narrow column.
 */
export const API_CODE = `const paper = await fetch(
  "https://api.papermache.co/260034",
  { headers: { Authorization: KEY } },
).then((res) => res.json());

article.innerHTML = paper.html;`;
