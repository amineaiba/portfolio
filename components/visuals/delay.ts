// style={after(1.2)} = this element waits 1.2 seconds after its step starts.
// visuals.css reads it as --d.
export function after(seconds: number) {
  return { "--d": `${seconds}s` } as React.CSSProperties;
}
