import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

// Placeholder untuk memastikan instalasi berjalan; ganti dengan animasi sebenarnya.
export const Main: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0a0a0c",
        color: "#d8d4cc",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "serif",
        fontSize: 120,
      }}
    >
      <div style={{ opacity }}>Hororanimation</div>
    </AbsoluteFill>
  );
};
