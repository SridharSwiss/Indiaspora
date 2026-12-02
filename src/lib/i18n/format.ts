export type Messages = Record<string, string>;
export function format(msg: string, vars?: Record<string, string | number>) {
  return vars ? msg.replace(/\{(\w+)\}/g, (_, k) => (k in vars ? String(vars[k]) : `{${k}}`)) : msg;
}
