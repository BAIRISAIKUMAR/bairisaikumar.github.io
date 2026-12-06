const Signature = ({ className = '', slow = false }) => {
  return (
    <svg
      viewBox="0 0 460 120"
      className={`sig-svg sig-write ${slow ? '' : 'sig-write--nav'} ${className}`}
      aria-label="Bairi Saikumar signature"
      role="img"
    >
      <text
        x="230"
        y="74"
        textAnchor="middle"
        fill="currentColor"
        style={{
          fontFamily: 'var(--font-sig)',
          fontSize: '64px',
          fontWeight: 400,
          letterSpacing: '0.01em'
        }}
      >
        Bairi Saikumar
      </text>
      <path
        d="M52 94 C150 82, 305 78, 408 88"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        opacity="0.88"
      />
    </svg>
  );
};

export default Signature;
