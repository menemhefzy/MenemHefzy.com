import React, { useId } from 'react';

interface IconProps {
  className?: string;
}

export const MsLogoIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <rect x="2" y="2" width="9.5" height="9.5" fill="#F25022" />
    <rect x="12.5" y="2" width="9.5" height="9.5" fill="#7FBA00" />
    <rect x="2" y="12.5" width="9.5" height="9.5" fill="#00A4EF" />
    <rect x="12.5" y="12.5" width="9.5" height="9.5" fill="#FFB900" />
  </svg>
);

export const Microsoft365Icon = MsLogoIcon;

export const Dynamics365Icon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => {
  const id = useId();
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-1`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6B7FF7" />
          <stop offset="100%" stopColor="#2B44C9" />
        </linearGradient>
        <linearGradient id={`${id}-2`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#1E35B0" />
          <stop offset="100%" stopColor="#5B72F2" />
        </linearGradient>
      </defs>
      <path
        d="M5 4.5C5 3.1 6.1 2 7.5 2L22 5.2C26.5 6.2 29 9 29 12.2C29 15.4 26.2 17.6 22 18.8V13.2C22 10.4 20.1 8.6 17 8.2V13.8C17 16.2 15.4 17.6 12.8 17.8L7.5 18.2C6.1 18.3 5 17.2 5 15.8V4.5Z"
        fill={`url(#${id}-1)`}
      />
      <path
        d="M29 12.2C29 15.8 25.5 18.2 19 19.6L11.5 21.2C10.1 21.5 9 22.7 9 24.2V27.5C9 28.9 10.1 30 11.5 30L22.5 26.8C26.6 25.6 29 22.8 29 19.2V12.2Z"
        fill={`url(#${id}-2)`}
        opacity="0.9"
      />
    </svg>
  );
};

export const SalesIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => {
  const id = useId();
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-1`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1E40AF" />
          <stop offset="100%" stopColor="#111827" />
        </linearGradient>
        <linearGradient id={`${id}-2`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
      </defs>
      <path d="M2 18C2 25.7 8.3 30 16 30C23.7 30 30 25.7 30 18H2Z" fill={`url(#${id}-1)`} />
      <rect x="3" y="12" width="5" height="8" rx="2.5" fill="#1E40AF" />
      <rect x="8" y="7" width="5" height="13" rx="2.5" fill="#1D4ED8" />
      <path d="M13 4.5C13 3.1 14.1 2 15.5 2H16C23.7 2 30 8.3 30 16V18H13V4.5Z" fill={`url(#${id}-2)`} />
    </svg>
  );
};

export const CustomerServiceIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => {
  const id = useId();
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-1`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#8B5CF6" />
          <stop offset="100%" stopColor="#6D28D9" />
        </linearGradient>
        <linearGradient id={`${id}-2`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#C084FC" />
          <stop offset="100%" stopColor="#A855F7" />
        </linearGradient>
      </defs>
      <path
        d="M21 5H27C28.7 5 30 6.3 30 8V13.5C30 15.5 29 17.4 27.4 18.6L19.5 24.5L13 15.5L19.5 6.2C19.9 5.5 20.4 5 21 5Z"
        fill={`url(#${id}-2)`}
      />
      <path
        d="M5 5H11C11.8 5 12.6 5.4 13.1 6L22.5 18.2C24.2 20.4 27.5 20.2 29 17.8L19.6 27.5C17.6 29.5 14.4 29.5 12.4 27.5L3.6 18.2C2.6 17.1 2 15.6 2 14V8C2 6.3 3.3 5 5 5Z"
        fill={`url(#${id}-1)`}
      />
    </svg>
  );
};

export const FieldServiceIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => {
  const id = useId();
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-1`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#B45309" />
          <stop offset="100%" stopColor="#78350F" />
        </linearGradient>
        <linearGradient id={`${id}-2`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
      </defs>
      <path d="M9 3H23L29.5 14.5L24.5 23.5H19L16 29L13 23.5H7.5L2.5 14.5L9 3Z" fill={`url(#${id}-2)`} />
      <path d="M9 3H21.5L13.5 23.5H7.5L2.5 14.5L9 3Z" fill={`url(#${id}-1)`} />
      <path
        d="M16 8C19.5 8 22.5 10.8 22.5 14.5C22.5 18.5 16 27.5 16 27.5L12.5 21.5L18.5 8.5C17.7 8.2 16.9 8 16 8Z"
        fill="#FBBF24"
      />
    </svg>
  );
};

export const CustomerInsightsIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => {
  const id = useId();
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-1`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0E7490" />
          <stop offset="100%" stopColor="#155E75" />
        </linearGradient>
        <linearGradient id={`${id}-2`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#06B6D4" />
          <stop offset="100%" stopColor="#0891B2" />
        </linearGradient>
        <linearGradient id={`${id}-3`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#67E8F9" />
          <stop offset="100%" stopColor="#22D3EE" />
        </linearGradient>
      </defs>
      <rect x="3" y="6" width="9" height="20" rx="4.5" fill={`url(#${id}-1)`} />
      <path
        d="M11 5.5C11 3.2 13.5 1.8 15.5 3L27.5 10C29.5 11.2 29.5 14 27.5 15.2L15.5 22.2C13.5 23.4 11 22 11 19.7V5.5Z"
        fill={`url(#${id}-2)`}
      />
      <path
        d="M11 14.5C11 12.2 13.5 10.8 15.5 12L27.5 19C29.5 20.2 29.5 23 27.5 24.2L15.5 29.5C13.5 30.5 11 29.1 11 26.8V14.5Z"
        fill={`url(#${id}-1)`}
        opacity="0.92"
      />
      <path
        d="M11 13.5C11 11.4 13.3 10.1 15.1 11.2L20.5 14.4C22.2 15.4 22.2 17.8 20.5 18.8L15.1 22C13.3 23.1 11 21.8 11 19.7V13.5Z"
        fill={`url(#${id}-3)`}
      />
    </svg>
  );
};

export const ContactCenterIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => {
  const id = useId();
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-1`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4338CA" />
          <stop offset="100%" stopColor="#312E81" />
        </linearGradient>
        <linearGradient id={`${id}-2`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6366F1" />
          <stop offset="100%" stopColor="#4F46E5" />
        </linearGradient>
        <radialGradient id={`${id}-orb`} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#E0E7FF" />
          <stop offset="100%" stopColor="#A5B4FC" />
        </radialGradient>
      </defs>
      <path
        d="M16 7.5C18.5 4.2 23.5 3.5 27 6.5C30.5 9.5 31 15 27.5 19L17.5 29.2C16.7 30 15.3 30 14.5 29.2L4.5 19C1 15 1.5 9.5 5 6.5C8.5 3.5 13.5 4.2 16 7.5Z"
        fill={`url(#${id}-2)`}
      />
      <path
        d="M5 6.5C8.5 3.5 14 4.2 17 8.2C19.5 11.5 18 16.5 14.5 19L23.5 23L17.5 29.2C16.7 30 15.3 30 14.5 29.2L4.5 19C1 15 1.5 9.5 5 6.5Z"
        fill={`url(#${id}-1)`}
      />
      <circle cx="16" cy="13.5" r="5.5" fill={`url(#${id}-orb)`} />
    </svg>
  );
};

export const CustomerVoiceIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => {
  const id = useId();
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-2`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#14B8A6" />
          <stop offset="100%" stopColor="#0D9488" />
        </linearGradient>
      </defs>
      <circle cx="16" cy="16" r="13" fill={`url(#${id}-2)`} />
      <path
        d="M10 16C10 12.7 12.7 10 16 10C19.3 10 22 12.7 22 16C22 18.5 20.5 20.7 18.3 21.6L18 24L15 22H16C12.7 22 10 19.3 10 16Z"
        fill="#FFFFFF"
      />
      <circle cx="13.5" cy="16" r="1.2" fill="#0F766E" />
      <circle cx="16" cy="16" r="1.2" fill="#0F766E" />
      <circle cx="18.5" cy="16" r="1.2" fill="#0F766E" />
    </svg>
  );
};

export const FinanceIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => {
  const id = useId();
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-1`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#065F46" />
          <stop offset="100%" stopColor="#022C22" />
        </linearGradient>
        <linearGradient id={`${id}-2`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
        <linearGradient id={`${id}-3`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6EE7B7" />
          <stop offset="100%" stopColor="#34D399" />
        </linearGradient>
      </defs>
      <rect x="3" y="4" width="26" height="24" rx="6" fill={`url(#${id}-1)`} />
      <path
        d="M3 20L14 11.5C15.5 10.3 17.6 10.5 18.8 11.9L20.5 13.8C21.7 15.1 23.7 15.2 25 14L29 10.5V22C29 25.3 26.3 28 23 28H9C5.7 28 3 25.3 3 22V20Z"
        fill={`url(#${id}-2)`}
      />
      <path
        d="M10 28L22.5 17.5C24.5 15.8 27.5 16.2 29 18.3V22C29 25.3 26.3 28 23 28H10Z"
        fill={`url(#${id}-3)`}
      />
    </svg>
  );
};

export const ScmIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => {
  const id = useId();
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-1`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1E3A8A" />
          <stop offset="100%" stopColor="#172554" />
        </linearGradient>
        <linearGradient id={`${id}-2`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#2563EB" />
        </linearGradient>
      </defs>
      <path d="M2 16.5C2 11.2 5.8 7.5 10.2 7.5C13.5 7.5 15.5 10.5 15.5 15.5V23.5C15.5 27.2 12.6 30 8.8 30C4.8 30 2 27.2 2 23.2V16.5Z" fill={`url(#${id}-1)`} />
      <path d="M30 15.5C30 20.8 26.2 24.5 21.8 24.5C18.5 24.5 16.5 21.5 16.5 16.5V8.5C16.5 4.8 19.4 2 23.2 2C27.2 2 30 4.8 30 8.8V15.5Z" fill={`url(#${id}-1)`} />
      <path
        d="M10.2 7.5C14.8 7.5 16.5 11.5 16.5 16C16.5 20.5 18.2 24.5 22.8 24.5C19.5 28 14.5 30 8.8 30C11.5 28 12.2 25 12.2 20V14C12.2 10.5 11 8.5 10.2 7.5Z"
        fill={`url(#${id}-2)`}
      />
      <path
        d="M23.2 2C17.5 2 12.5 4 9.2 7.5C13.8 7.5 15.5 11.5 15.5 16C15.5 20.5 17.2 24.5 21.8 24.5C20.5 23 19.8 20.5 19.8 16V10C19.8 5.5 21 3.5 23.2 2Z"
        fill={`url(#${id}-2)`}
        opacity="0.92"
      />
    </svg>
  );
};

export const BusinessCentralIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => {
  const id = useId();
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-1`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0284C7" />
          <stop offset="100%" stopColor="#1E3A8A" />
        </linearGradient>
        <linearGradient id={`${id}-2`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#A7F3D0" />
          <stop offset="50%" stopColor="#2DD4BF" />
          <stop offset="100%" stopColor="#0D9488" />
        </linearGradient>
      </defs>
      <circle cx="16" cy="8.5" r="6.5" fill={`url(#${id}-1)`} />
      <circle cx="16" cy="23.5" r="6.5" fill={`url(#${id}-1)`} />
      <path d="M11 8.5L5.2 14.3C2.6 16.9 2.6 21.1 5.2 23.7C7.8 26.3 12 26.3 14.6 23.7L18 20.3V11.7L14.6 8.5H11Z" fill={`url(#${id}-2)`} />
      <path d="M21 23.5L26.8 17.7C29.4 15.1 29.4 10.9 26.8 8.3C24.2 5.7 20 5.7 17.4 8.3L14 11.7V20.3L17.4 23.5H21Z" fill={`url(#${id}-2)`} opacity="0.92" />
    </svg>
  );
};

export const ProjectOpsIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => {
  const id = useId();
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-1`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F43F5E" />
          <stop offset="100%" stopColor="#881337" />
        </linearGradient>
        <linearGradient id={`${id}-2`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FDBA74" />
          <stop offset="50%" stopColor="#FB7185" />
          <stop offset="100%" stopColor="#E11D48" />
        </linearGradient>
      </defs>
      <path
        d="M11 2.5C15.5 2.5 19.2 5.5 20.5 9.5L26 17.5L19.5 26.5H9.5C6.5 26.5 4 24 4 21C4 19 5.2 17.2 6.8 16L4.5 11.5C3.5 9.5 3.5 7 4.8 5C6.2 3.4 8.5 2.5 11 2.5Z"
        fill={`url(#${id}-1)`}
      />
      <path
        d="M18 2.5C21 2.5 23.6 4.2 25 6.8L29.5 14.5C30.4 16 30.4 17.8 29.5 19.3L24.5 27.5C23.3 29.3 21.3 30.2 19.2 30.2H11C7.2 30.2 4 27 4 23.2C4 21.8 4.5 20.5 5.2 19.4C5.5 22.2 7.8 24.4 10.6 24.4H17.2C18.4 24.4 19.5 23.8 20.1 22.7L23 17.5C23.4 16.8 23.4 16 23 15.3L17.5 6.2C16.5 4.5 14.6 3.5 12.6 3.5C14.1 2.8 16 2.5 18 2.5Z"
        fill={`url(#${id}-2)`}
      />
    </svg>
  );
};

export const CommerceIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => {
  const id = useId();
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-1`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#92400E" />
          <stop offset="100%" stopColor="#451A03" />
        </linearGradient>
        <linearGradient id={`${id}-2`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#D97706" />
        </linearGradient>
        <linearGradient id={`${id}-3`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#D97706" />
          <stop offset="100%" stopColor="#9A3412" />
        </linearGradient>
      </defs>
      <path d="M11 6H28.5C29.6 6 30.4 7 30.1 8.1L28.2 15.1C28 15.9 27.2 16.5 26.4 16.5H13L11 6Z" fill={`url(#${id}-2)`} />
      <path d="M13 19.5H20.5C23.8 19.5 26.5 22.2 26.5 25.5C26.5 28.2 24.5 30 21.8 30H12L13 19.5Z" fill={`url(#${id}-3)`} />
      <path d="M2 5.5C2 4.4 2.9 3.5 4 3.5H10.5C11.4 3.5 12.2 4.1 12.4 5L16.2 23.5C16.8 26.5 19 29 22 30H10.5C7.2 30 4.6 27.6 4.1 24.4L2 5.5Z" fill={`url(#${id}-1)`} />
    </svg>
  );
};

export const HrIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => {
  const id = useId();
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-1`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6D28D9" />
          <stop offset="100%" stopColor="#4C1D95" />
        </linearGradient>
        <linearGradient id={`${id}-2`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#C084FC" />
          <stop offset="100%" stopColor="#8B5CF6" />
        </linearGradient>
        <radialGradient id={`${id}-orb`} cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FCE7F3" />
          <stop offset="100%" stopColor="#D8B4FE" />
        </radialGradient>
      </defs>
      <path d="M6 3H23C26.9 3 30 6.1 30 10V26C30 28.2 28.2 30 26 30H13V10H6C4.3 10 3 8.7 3 7V6C3 4.3 4.3 3 6 3Z" fill={`url(#${id}-1)`} />
      <path d="M3 7C3 8.7 4.3 10 6 10H20C22.2 10 24 11.8 24 14V26C24 28.2 22.2 30 20 30H11V14.5H6C4.3 14.5 3 13.2 3 11.5V7Z" fill={`url(#${id}-2)`} />
      <circle cx="10.5" cy="22.5" r="7.5" fill={`url(#${id}-orb)`} />
    </svg>
  );
};

export const PowerAppsIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => {
  const id = useId();
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-1`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#742774" />
          <stop offset="100%" stopColor="#A855F7" />
        </linearGradient>
      </defs>
      <polygon points="16,3 29,16 16,29 3,16" fill={`url(#${id}-1)`} />
      <polygon points="19,7 28,16 19,25 10,16" fill="#F0ABFC" opacity="0.9" />
    </svg>
  );
};

export const PowerPagesIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
    <path d="M6 6C6 4.3 7.3 3 9 3H20L27 10V26C27 27.7 25.7 29 24 29H9C7.3 29 6 27.7 6 26V6Z" fill="#4338CA" />
    <polygon points="20,3 27,10 20,10" fill="#C7D2FE" />
  </svg>
);

export const PowerAutomateIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
    <path d="M4 9L17 4L28 16L17 28L4 23L13 16L4 9Z" fill="#0066FF" />
    <path d="M13 16L22 9L28 16L22 23L13 16Z" fill="#BAE6FD" opacity="0.9" />
  </svg>
);

export const CopilotStudioIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => {
  const id = useId();
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-1`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0D9488" />
          <stop offset="50%" stopColor="#0284C7" />
          <stop offset="100%" stopColor="#6366F1" />
        </linearGradient>
      </defs>
      <rect x="4" y="5" width="16" height="15" rx="5" fill={`url(#${id}-1)`} />
      <rect x="12" y="12" width="16" height="15" rx="5" fill="#38BDF8" opacity="0.88" />
      <circle cx="12" cy="12.5" r="2.5" fill="#FFFFFF" />
      <circle cx="20" cy="19.5" r="2.5" fill="#FFFFFF" />
    </svg>
  );
};

export const DataverseIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => {
  const id = useId();
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-1`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#15803D" />
          <stop offset="100%" stopColor="#22C55E" />
        </linearGradient>
        <linearGradient id={`${id}-2`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4ADE80" />
          <stop offset="100%" stopColor="#86EFAC" />
        </linearGradient>
      </defs>
      <ellipse cx="13" cy="16" rx="9" ry="6.5" transform="rotate(-25 13 16)" fill={`url(#${id}-1)`} />
      <ellipse cx="19" cy="16" rx="9" ry="6.5" transform="rotate(-25 19 16)" fill={`url(#${id}-2)`} opacity="0.9" />
    </svg>
  );
};

export const FabricIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => {
  const id = useId();
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-1`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#117865" />
          <stop offset="100%" stopColor="#2BB673" />
        </linearGradient>
        <linearGradient id={`${id}-2`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#52C498" />
          <stop offset="100%" stopColor="#A7E3B5" />
        </linearGradient>
      </defs>
      <polygon points="16,17 29,22.5 16,29 3,22.5" fill={`url(#${id}-1)`} />
      <polygon points="16,10 29,15.5 16,22 3,15.5" fill="#1F9D68" />
      <polygon points="16,3 29,8.5 16,15 3,8.5" fill={`url(#${id}-2)`} />
    </svg>
  );
};

export const PowerBiIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
    <rect x="4" y="16" width="6" height="12" rx="3" fill="#EAB308" />
    <rect x="13" y="9" width="6" height="19" rx="3" fill="#F59E0B" />
    <rect x="22" y="3" width="6" height="25" rx="3" fill="#F97316" />
  </svg>
);

export const AzureIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
    <path d="M19.5 3L8 23.5h7.5L19.5 3z" fill="#0078D4" />
    <path d="M19.5 3L13.8 17.2l6.4 5.3L27 23.5 19.5 3z" fill="#50E6FF" opacity="0.8" />
    <path d="M5 24.5L15 29h9l-7-4.5H5z" fill="#005BA1" />
  </svg>
);

export const EntraIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
    <circle cx="16" cy="16" r="13" fill="#0078D4" opacity="0.15" />
    <path
      d="M16 4C9.4 4 4 9.4 4 16s5.4 12 12 12 12-5.4 12-12S22.6 4 16 4zm0 4.5a4 4 0 1 1 0 8 4 4 0 0 1 0-8zm0 16.5c-3.1 0-5.8-1.5-7.5-3.8.1-2.5 5-3.8 7.5-3.8s7.4 1.3 7.5 3.8c-1.7 2.3-4.4 3.8-7.5 3.8z"
      fill="#0078D4"
    />
  </svg>
);

export const PurviewIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
    <circle cx="16" cy="16" r="12" fill="#0EA5E9" />
    <circle cx="16" cy="16" r="8" fill="#FFFFFF" />
    <circle cx="16" cy="16" r="4.5" fill="#0284C7" />
  </svg>
);

export const FoundryIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
    <path d="M6 27L11 5H20L18 13H26L23 21H15L13 27H6Z" fill="#1D4ED8" />
    <polygon points="12,14 18,7 23,14 17,21" fill="#60A5FA" opacity="0.85" />
  </svg>
);

export const TeamsIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
    <path d="M20.5 7.5A3.5 3.5 0 1 0 20.5.5a3.5 3.5 0 0 0 0 7zM24 9h-7a2 2 0 0 0-2 2v6.2c.8.5 1.8.8 3 .8h6c1.7 0 3-1.3 3-3V12a3 3 0 0 0-3-3z" fill="#7B83EB" />
    <path d="M12.5 12A4.5 4.5 0 1 0 12.5 3a4.5 4.5 0 0 0 0 9z" fill="#505AC9" />
    <path d="M18 14H7a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h11a3 3 0 0 0 3-3v-8a3 3 0 0 0-3-3z" fill="#505AC9" />
    <path d="M12.5 18a1.5 1.5 0 0 1 1.5 1.5v5a1.5 1.5 0 0 1-3 0v-5a1.5 1.5 0 0 1 1.5-1.5z" fill="#FFFFFF" />
  </svg>
);

export const OutlookIcon: React.FC<IconProps> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
    <path d="M18 5h9a3 3 0 0 1 3 3v16a3 3 0 0 1-3 3h-9V5z" fill="#0078D4" />
    <path d="M18 9l10 7-10 7V9z" fill="#28A8EA" opacity="0.8" />
    <rect x="2" y="7" width="16" height="18" rx="2.5" fill="#106EBE" />
    <ellipse cx="10" cy="16" rx="4" ry="4.5" fill="#FFFFFF" />
    <ellipse cx="10" cy="16" rx="2.2" ry="2.7" fill="#106EBE" />
  </svg>
);

export const WorkloadIconMap: Record<string, React.FC<IconProps>> = {
  m365: MsLogoIcon,
  teams: TeamsIcon,
  outlook: OutlookIcon,
  d365exp: Dynamics365Icon,
  sales: SalesIcon,
  ci_data: CustomerInsightsIcon,
  ci_journeys: CustomerInsightsIcon,
  'customer-insights': CustomerInsightsIcon,
  service: CustomerServiceIcon,
  'customer-service': CustomerServiceIcon,
  contact: ContactCenterIcon,
  'contact-center': ContactCenterIcon,
  field: FieldServiceIcon,
  'field-service': FieldServiceIcon,
  projectops: ProjectOpsIcon,
  'project-operations': ProjectOpsIcon,
  finance: FinanceIcon,
  scm: ScmIcon,
  commerce: CommerceIcon,
  hr: HrIcon,
  'human-resources': HrIcon,
  bc: BusinessCentralIcon,
  'business-central': BusinessCentralIcon,
  'customer-voice': CustomerVoiceIcon,
  powerapps: PowerAppsIcon,
  powerpages: PowerPagesIcon,
  automate: PowerAutomateIcon,
  copilotstudio: CopilotStudioIcon,
  dataverse: DataverseIcon,
  dvapi: DataverseIcon,
  virtualtables: DataverseIcon,
  fabriclink: FabricIcon,
  onelake: FabricIcon,
  lakehouse: FabricIcon,
  warehouse: FabricIcon,
  engineering: FabricIcon,
  factory: FabricIcon,
  rti: FabricIcon,
  science: FabricIcon,
  semantic: PowerBiIcon,
  powerbi: PowerBiIcon,
  graph: AzureIcon,
  connectors: PowerAppsIcon,
  apim: AzureIcon,
  logicapps: AzureIcon,
  servicebus: AzureIcon,
  functions: AzureIcon,
  eventgrid: AzureIcon,
  models: FoundryIcon,
  agentservice: FoundryIcon,
  tools: FoundryIcon,
  evaluation: FoundryIcon,
  observability: FoundryIcon,
  entra: EntraIcon,
  purview: PurviewIcon,
  compliance: PurviewIcon,
  dlp: PurviewIcon,
  rbac: AzureIcon,
  managedenv: PowerAppsIcon,
  envstrategy: PowerAppsIcon,
  pipelines: PowerAutomateIcon,
  monitoring: AzureIcon,
};
