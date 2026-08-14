import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

/** A registration mark, not a letter — it reads at 16px in a crowded tab bar. */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#000000",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 22,
            height: 3,
            background: "#4a78e8",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 3,
            height: 22,
            background: "#e9e7e2",
          }}
        />
      </div>
    ),
    size,
  );
}
