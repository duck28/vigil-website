export function VigilMark({ size = 24 }: { size?: number }) {
  return (
    <img
      src="/vigil-icon.png"
      alt=""
      width={size}
      height={size}
      className="mz-mark"
    />
  );
}
