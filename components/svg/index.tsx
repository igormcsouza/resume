// Flag icons (from svgrepo.com), inlined so no SVG build loader is needed.
import type { SVGProps } from "react";

const icon = { xmlns: "http://www.w3.org/2000/svg", width: "1em", height: "1em", "aria-hidden": true } as const;

export function BrazilIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...icon} viewBox="0 0 36 36" {...props}>
      <path fill="#009B3A" d="M36 27a4 4 0 0 1-4 4H4a4 4 0 0 1-4-4V9a4 4 0 0 1 4-4h28a4 4 0 0 1 4 4z" />
      <path fill="#FEDF01" d="M32.728 18 18 29.124 3.272 18 18 6.875z" />
      <circle cx="17.976" cy="17.924" r="6.458" fill="#002776" />
      <path fill="#CBE9D4" d="M12.277 14.887a6.4 6.4 0 0 0-.672 2.023c3.995-.29 9.417 1.891 11.744 4.595.402-.604.7-1.28.883-2.004-2.872-2.808-7.917-4.63-11.955-4.614" />
      <path fill="#88C9F9" d="M12 18.233h1v1h-1zm1 2h1v1h-1z" />
      <path fill="#55ACEE" d="M15 18.233h1v1h-1zm2 1h1v1h-1zm4 2h1v1h-1zm-3 1h1v1h-1zm3-6h1v1h-1z" />
      <path fill="#3B88C3" d="M19 20.233h1v1h-1z" />
    </svg>
  );
}

export function EnglandIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...icon} viewBox="0 0 496 496" {...props}>
      <path fill="#fff" d="M496 369.6c0 27.2-21.6 46.4-48 46.4H48c-26.4 0-48-19.2-48-46.4V126.4C0 99.2 21.6 80 48 80h400c26.4 0 48 19.2 48 46.4z" />
      <path fill="#e9f3f4" d="M48 80h400c26.4 0 48 19.2 48 46.4v243.2c0 27.2-22.4 46.4-48.8 46.4" />
      <path fill="#d9eced" d="M496 368.8c0 27.2-21.6 47.2-48 47.2H48c-26.4 0-48-20.8-48-48M48 80h400c26.4 0 48 19.2 48 46.4V216" />
      <path fill="#d32027" d="M496 216H280V80h-64v136H0v64h216v136h64V280h216z" />
      <path fill="#aa0015" d="M216 368h64v48h-64zM280 80h-64v136h-5.6l75.2 64H496v-64H280z" />
    </svg>
  );
}
