import { motion } from 'motion/react';

export function HuggingBears({ customImageUrl }) {
  if (customImageUrl) {
    return (
      <div className="relative flex flex-col items-center justify-center w-40 h-40 select-none">
        <motion.img
          src={customImageUrl}
          alt="Bubu and Dudu bears hugging"
          className="relative z-10 w-36 h-36 object-contain select-none"
          animate={{ y: [0, -3, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        />
        <div
          aria-hidden="true"
          className="w-24 h-2.5 -mt-1.5 rounded-full bg-[#F2B8CD]/65 blur-[1px]"
        />
      </div>
    );
  }

  return (
    <motion.div
      className="relative flex items-center justify-center w-52 h-48 select-none"
      animate={{ y: [0, -5, 0] }}
      transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
    >
      {/* Floating heart right above the hugging bears */}
      <motion.svg
        viewBox="0 0 36 32"
        className="absolute -top-1 w-9 h-8 drop-shadow-sm"
        animate={{ y: [0, -7, 0], scale: [1, 1.14, 1], rotate: [-4, 4, -4] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        aria-hidden="true"
      >
        <path
          d="M18 29.5C18 29.5 3 20.6 3 10.5C3 5.8 6.8 2 11.5 2C14.3 2 16.8 3.4 18 5.5C19.2 3.4 21.7 2 24.5 2C29.2 2 33 5.8 33 10.5C33 20.6 18 29.5 18 29.5Z"
          fill="#DB2777"
          stroke="#FFF9FB"
          strokeWidth="2"
        />
      </motion.svg>

      {/* Kawaii Hugging Bears SVG */}
      <svg
        viewBox="0 0 240 200"
        className="w-full h-full overflow-visible"
        role="img"
        aria-label="Two adorable pastel bears hugging affectionately"
      >
        {/* Soft ground shadow */}
        <ellipse cx="120" cy="182" rx="76" ry="11" fill="#F2B8CD" opacity="0.55" />

        {/* LEFT BEAR (Warm Caramel / Mocha Bear) */}
        <g transform="translate(8, 6)">
          <circle cx="52" cy="54" r="17" fill="#D99B72" stroke="#6B102E" strokeWidth="3.2" />
          <circle cx="52" cy="54" r="9" fill="#F6C3CC" />
          <circle cx="102" cy="48" r="16" fill="#D99B72" stroke="#6B102E" strokeWidth="3.2" />
          <circle cx="102" cy="48" r="8.5" fill="#F6C3CC" />

          <path
            d="M44 114 C40 154, 52 174, 80 174 C108 174, 120 154, 114 114"
            fill="#D99B72"
            stroke="#6B102E"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <ellipse cx="62" cy="172" rx="13" ry="8" fill="#C9875D" stroke="#6B102E" strokeWidth="3" />
          <ellipse cx="94" cy="172" rx="12" ry="8" fill="#C9875D" stroke="#6B102E" strokeWidth="3" />

          <ellipse cx="78" cy="88" rx="39" ry="35" fill="#D99B72" stroke="#6B102E" strokeWidth="3.2" />

          <ellipse cx="86" cy="96" rx="14" ry="10.5" fill="#FFF3EC" />
          <ellipse cx="88" cy="92.5" rx="4.5" ry="3.2" fill="#6B102E" />
          <path
            d="M84 98 Q88 103 93 98"
            fill="none"
            stroke="#6B102E"
            strokeWidth="2.6"
            strokeLinecap="round"
          />

          <path
            d="M62 84 Q67 78 72 84"
            fill="none"
            stroke="#6B102E"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M92 82 Q97 76 102 82"
            fill="none"
            stroke="#6B102E"
            strokeWidth="3"
            strokeLinecap="round"
          />

          <ellipse cx="59" cy="94" rx="6.5" ry="4" fill="#F472B6" opacity="0.55" />
          <ellipse cx="105" cy="92" rx="6" ry="3.8" fill="#F472B6" opacity="0.55" />
        </g>

        {/* RIGHT BEAR (Cream / Milk Bear) */}
        <g transform="translate(-4, 8)">
          <circle cx="136" cy="48" r="16" fill="#FFF7F4" stroke="#6B102E" strokeWidth="3.2" />
          <circle cx="136" cy="48" r="8.5" fill="#FBCFE8" />
          <circle cx="186" cy="54" r="17" fill="#FFF7F4" stroke="#6B102E" strokeWidth="3.2" />
          <circle cx="186" cy="54" r="9" fill="#FBCFE8" />

          <path
            d="M122 114 C116 154, 128 174, 156 174 C184 174, 196 154, 192 114"
            fill="#FFF7F4"
            stroke="#6B102E"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <ellipse cx="142" cy="172" rx="12" ry="8" fill="#FFE8EF" stroke="#6B102E" strokeWidth="3" />
          <ellipse cx="174" cy="172" rx="13" ry="8" fill="#FFE8EF" stroke="#6B102E" strokeWidth="3" />

          <ellipse cx="158" cy="88" rx="39" ry="35" fill="#FFF7F4" stroke="#6B102E" strokeWidth="3.2" />

          <ellipse cx="149" cy="96" rx="14" ry="10.5" fill="#FFEBF1" />
          <ellipse cx="147" cy="92.5" rx="4.5" ry="3.2" fill="#6B102E" />
          <path
            d="M142 98 Q147 103 152 98"
            fill="none"
            stroke="#6B102E"
            strokeWidth="2.6"
            strokeLinecap="round"
          />

          <path
            d="M134 82 Q139 76 144 82"
            fill="none"
            stroke="#6B102E"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M164 84 Q169 78 174 84"
            fill="none"
            stroke="#6B102E"
            strokeWidth="3"
            strokeLinecap="round"
          />

          <ellipse cx="131" cy="92" rx="6" ry="3.8" fill="#FB7185" opacity="0.5" />
          <ellipse cx="177" cy="94" rx="6.5" ry="4" fill="#FB7185" opacity="0.5" />
        </g>

        {/* Hugging Arms overlapping in center */}
        <motion.g
          animate={{ scale: [1, 1.03, 1] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '120px 135px' }}
        >
          <path
            d="M92 126 C112 120, 134 128, 138 142 C140 150, 128 156, 114 148"
            fill="#D99B72"
            stroke="#6B102E"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M150 134 C132 132, 112 140, 108 152 C106 159, 118 164, 132 156"
            fill="#FFF7F4"
            stroke="#6B102E"
            strokeWidth="3.2"
            strokeLinecap="round"
          />
          <path
            d="M120 144 C120 144 111 138 111 132.5 C111 129.5 113.4 127.5 116 127.5 C117.7 127.5 119.2 128.4 120 129.7 C120.8 128.4 122.3 127.5 124 127.5 C126.6 127.5 129 129.5 129 132.5 C129 138 120 144 120 144 Z"
            fill="#DB2777"
            stroke="#FFF9FB"
            strokeWidth="1.6"
          />
        </motion.g>
      </svg>
    </motion.div>
  );
}
