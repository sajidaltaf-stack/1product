export function PaymentMarks() {
  return (
    <div className="pay-methods">
      <span>Payment methods</span>
      <div className="pay-marks" aria-label="Visa, Mastercard, American Express, Discover, Apple Pay, and Google Pay">
        <svg viewBox="0 0 48 32" role="img" aria-label="Visa">
          <rect width="48" height="32" rx="4" fill="#1a1f71" />
          <text x="24" y="21" textAnchor="middle" fill="white" fontSize="13" fontStyle="italic" fontWeight="700" fontFamily="Arial, sans-serif">
            VISA
          </text>
        </svg>
        <svg viewBox="0 0 48 32" role="img" aria-label="Mastercard">
          <rect width="48" height="32" rx="4" fill="#fff" stroke="#e7e5e4" />
          <circle cx="20" cy="16" r="8" fill="#eb001b" />
          <circle cx="28" cy="16" r="8" fill="#f79e1b" />
          <path d="M24 9.8a8 8 0 0 1 0 12.4 8 8 0 0 1 0-12.4z" fill="#ff5f00" />
        </svg>
        <svg viewBox="0 0 48 32" role="img" aria-label="American Express">
          <rect width="48" height="32" rx="4" fill="#2e77bc" />
          <text x="24" y="19" textAnchor="middle" fill="white" fontSize="8" fontWeight="700" fontFamily="Arial, sans-serif">
            AMEX
          </text>
        </svg>
        <svg viewBox="0 0 48 32" role="img" aria-label="Discover">
          <rect width="48" height="32" rx="4" fill="#fff" stroke="#e7e5e4" />
          <text x="8" y="19" fill="#231f20" fontSize="7" fontWeight="700" fontFamily="Arial, sans-serif">
            DISC
          </text>
          <circle cx="34" cy="16" r="7" fill="#f76b1c" />
        </svg>
        <svg viewBox="0 0 48 32" role="img" aria-label="Apple Pay">
          <rect width="48" height="32" rx="4" fill="#111" />
          <text x="24" y="20" textAnchor="middle" fill="white" fontSize="9" fontWeight="600" fontFamily="Arial, sans-serif">
            Pay
          </text>
        </svg>
        <svg viewBox="0 0 48 32" role="img" aria-label="Google Pay">
          <rect width="48" height="32" rx="4" fill="#fff" stroke="#e7e5e4" />
          <text x="24" y="20" textAnchor="middle" fontSize="10" fontWeight="700" fontFamily="Arial, sans-serif">
            <tspan fill="#4285f4">G</tspan>
            <tspan fill="#3c4043">Pay</tspan>
          </text>
        </svg>
      </div>
    </div>
  )
}
