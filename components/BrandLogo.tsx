export default function BrandLogo({
  className = "w-6 h-6",
  detailed = true,
}: {
  className?: string;
  detailed?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      aria-label="আল-ইহসান ফাউন্ডেশন"
    >
      <path
        d="M20 7C14 11 10 17.5 11.5 24.5C13 29.5 16.5 32.5 20 33C23.5 32.5 27 29.5 28.5 24.5C30 17.5 26 11 20 7Z"
        fill="none"
        stroke="#F7F5F0"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M20 11V32"
        stroke="#E3BE76"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {detailed && (
        <path
          d="M20 19L15 15.5M20 24L25.5 20.5"
          stroke="#E3BE76"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
}
