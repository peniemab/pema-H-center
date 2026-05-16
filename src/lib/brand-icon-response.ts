import { ImageResponse } from "next/og";
import { createElement } from "react";
import { brand } from "@/lib/brand";

export function brandIconResponse(size: number, maskable = false) {
  const fontSize = Math.round(size * (maskable ? 0.28 : 0.38));

  return new ImageResponse(
    createElement(
      "div",
      {
        style: {
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: brand.colors.primary,
          color: "#ffffff",
          fontSize,
          fontWeight: 700,
          fontFamily: "system-ui, sans-serif",
        },
      },
      brand.shortName.charAt(0),
    ),
    { width: size, height: size },
  );
}
