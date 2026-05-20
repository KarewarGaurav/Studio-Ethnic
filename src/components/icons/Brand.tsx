type IconProps = React.SVGProps<SVGSVGElement> & { size?: number };

function base(
  props: IconProps,
): React.SVGProps<SVGSVGElement> & { width: number; height: number } {
  const { size = 18, width, height, ...rest } = props;
  return {
    width: width ? Number(width) : size,
    height: height ? Number(height) : size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    ...rest,
  };
}

export function WhatsAppIcon(props: IconProps): React.ReactElement {
  return (
    <svg {...base(props)} aria-hidden="true">
      <path d="M3.5 20.5l1.3-4.4A8.5 8.5 0 1 1 8 19.4z" />
      <path d="M8.5 9.5c.3 1.3 1.1 2.5 2.1 3.4 1 1 2.2 1.8 3.4 2.1l1.2-1.2a.7.7 0 0 1 .8-.1l2 .9a.7.7 0 0 1 .4.8 3.2 3.2 0 0 1-3.2 2.8 9.7 9.7 0 0 1-9.7-9.7 3.2 3.2 0 0 1 2.8-3.2.7.7 0 0 1 .8.4l.9 2a.7.7 0 0 1-.1.8z" />
    </svg>
  );
}

export function InstagramIcon(props: IconProps): React.ReactElement {
  return (
    <svg {...base(props)} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function FacebookIcon(props: IconProps): React.ReactElement {
  return (
    <svg {...base(props)} aria-hidden="true">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}
