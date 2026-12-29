/*
  Deprecated in the datasheet redesign — nothing imports this file.
  It stays as an empty component only because the push tool cannot
  delete files from the repo; delete it in the GitHub UI when
  convenient. (The old version imported marqueeWords from
  src/data/site.ts, which no longer exists, and that broken import
  failed every Vercel build even though the component was unused —
  TypeScript checks every file in the project, imported or not.)
*/
export default function Marquee() {
  return null;
}
