import { cacheLife } from "next/cache";
import { createHighlighterCoreSync } from "shiki/core";
import { createJavaScriptRegexEngine } from "shiki/engine/javascript";
import javascript from "shiki/langs/javascript.mjs";
import python from "shiki/langs/python.mjs";
import darkPlus from "shiki/themes/dark-plus.mjs";
import lightPlus from "shiki/themes/light-plus.mjs";

/*
 * Code coloured the way VS Code colours it, by Shiki with VS Code's own
 * grammar and its Light+ and Dark+ themes. Only Python and JavaScript are loaded, and the
 * JavaScript regex engine keeps it synchronous with no WebAssembly, so it
 * renders the same on the server and in the browser.
 */
const highlighter = createHighlighterCoreSync({
  themes: [lightPlus, darkPlus],
  langs: [python, javascript],
  engine: createJavaScriptRegexEngine(),
});

type Language = "python" | "javascript";

/**
 * The code's coloured tokens. The tokenizer reads the clock to enforce its
 * own time limit, which Next.js won't allow while prerendering, so this
 * runs in a cache: once per piece of code, at build time, and reused.
 */
async function tokenize(code: string, lang: Language) {
  "use cache";
  cacheLife("max");
  return highlighter.codeToTokens(code, {
    lang,
    themes: { light: "light-plus", dark: "dark-plus" },
  }).tokens;
}

/** A code block with line numbers, in the mono font. */
export async function CodeBlock({
  code,
  lang = "python",
  className = "",
}: {
  code: string;
  lang?: Language;
  className?: string;
}) {
  const tokens = await tokenize(code, lang);
  return (
    <pre
      className={`rad-10 border border-fg/[0.055] bg-fg/[0.015] py-4 font-mono fs-13 leading-[1.7] ${className}`}
    >
      {tokens.map((line, i) => (
        <div key={i} className="flex">
          <span className="w-[calc(var(--u)*48)] flex-none pr-4 text-right text-fg-subtle/60 select-none">
            {i + 1}
          </span>
          <span className="whitespace-pre">
            {line.length === 0
              ? " "
              : line.map((token, j) => (
                  // Each token carries both themes' colours: Light+ as its
                  // colour, Dark+ in --shiki-dark for dark mode.
                  <span
                    key={j}
                    style={token.htmlStyle as React.CSSProperties}
                    className="dark:text-(--shiki-dark)!"
                  >
                    {token.content}
                  </span>
                ))}
          </span>
        </div>
      ))}
    </pre>
  );
}
