"use client";

import Script from "next/script";
import { type MouseEvent } from "react";
import { ROUTES } from "@/constants/routes";

function calendar() {
  return (
    window as Window & {
      Calendly?: {
        initPopupWidget: (options: { url: string }) => void;
        closePopupWidget: () => void;
      };
    }
  ).Calendly;
}

export default function ConsultationButton({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const url = process.env.NEXT_PUBLIC_CONSULTATION_URL || ROUTES.virtualAppointment;

  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    const widget = calendar();
    if (!widget?.initPopupWidget || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
      return;
    }
    event.preventDefault();
    widget.initPopupWidget({ url });
  }

  return (
    <>
      <link
        rel="stylesheet"
        href="https://assets.calendly.com/assets/external/widget.css"
        precedence="default"
      />
      <Script
        src="https://assets.calendly.com/assets/external/widget.js"
        strategy="lazyOnload"
      />
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        className={className}
      >
        {children}
      </a>
    </>
  );
}
