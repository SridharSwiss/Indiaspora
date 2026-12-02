import { Fragment, type ReactNode } from "react";

/**
 * Renders a translated whole-sentence string that contains markup tags, so
 * links / bold words stay inside ONE translation key and each language can
 * place them where its grammar needs them.
 *
 *   rich(tr("We do <b>not</b> sell your data. See <link>our policy</link>."), {
 *     b: (c) => <strong>{c}</strong>,
 *     link: (c) => <Link href={href("/privacy")}>{c}</Link>,
 *   })
 *
 * Supported tag forms: <name>…</name> and self-closing <name/>.
 * Only names present in `tags` are treated as markup; any other "<" text is
 * left as-is. Pure function: works in server and client components.
 */
export type RichTags = Record<string, (chunk: ReactNode) => ReactNode>;

export function rich(text: string, tags: RichTags): ReactNode {
  let i = 0;
  let k = 0;
  const parse = (closing?: string): ReactNode[] => {
    const out: ReactNode[] = [];
    let buf = "";
    const flush = () => { if (buf) { out.push(buf); buf = ""; } };
    while (i < text.length) {
      if (text[i] === "<") {
        const m = /^<(\/?)([A-Za-z][\w-]*)\s*(\/?)>/.exec(text.slice(i));
        if (m && tags[m[2]]) {
          const [whole, slash, name, self] = m;
          if (slash) {
            if (name === closing) { i += whole.length; flush(); return out; }
          } else {
            i += whole.length;
            flush();
            const render = tags[name];
            const child = self ? null : parse(name);
            out.push(<Fragment key={k++}>{render(self ? null : <>{child}</>)}</Fragment>);
            continue;
          }
        }
      }
      buf += text[i++];
    }
    flush();
    return out;
  };
  return <>{parse()}</>;
}
