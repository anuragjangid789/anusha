import { motion } from 'motion/react';

export function CelebrationBear({ customImageUrl, tenorPostId }) {
  if (tenorPostId) {
    return (
      <div className="w-48 h-48 rounded-2xl overflow-hidden bg-white border-2 border-white/90 pointer-events-none flex items-center justify-center">
        <iframe
          title="Bubu and Dudu celebrating"
          src={`https://tenor.com/embed/${tenorPostId}`}
          className="w-full h-full border-0 pointer-events-none"
          loading="lazy"
          scrolling="no"
        />
      </div>
    );
  }

  if (customImageUrl) {
    return (
      <motion.img
        src={customImageUrl}
        alt="Cute celebratory bear"
        className="w-44 h-44 object-contain select-none"
        animate={{ y: [0, -6, 0], rotate: [-1.5, 1.5, -1.5] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
      />
    );
  }

  return (
    <motion.div
      className="relative flex items-center justify-center w-48 h-44 select-none"
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
    >
      <motion.svg
        viewBox="0 0 220 200"
        className="w-full h-full overflow-visible"
        role="img"
        aria-label="Cute bear celebrating with heart balloons and party hat"
      >
        <ellipse cx="110" cy="184" rx="54" ry="9" fill="#F2B8CD" opacity="0.55" />

        <path
          d="M54 68 Q62 104 70 132"
          fill="none"
          stroke="#9D5C70"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M168 64 Q160 100 152 132"
          fill="none"
          stroke="#9D5C70"
          strokeWidth="2"
          strokeLinecap="round"
        />

        <motion.g
          animate={{ y: [0, -5, 0], rotate: [-4, 2, -4] }}
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '52px 52px' }}
        >
          <path
            d="M52 70 C52 70 30 56 30 41 C30 33.5 36 28 43 28 C47.3 28 50.5 30.2 52 33.4 C53.5 30.2 56.7 28 61 28 C68 28 74 33.5 74 41 C74 56 52 70 52 70 Z"
            fill="#F472B6"
            stroke="#6B102E"
            strokeWidth="2.6"
          />
          <ellipse cx="41" cy="39" rx="4" ry="2.2" transform="rotate(-25 41 39)" fill="#FFF9FB" opacity="0.7" />
        </motion.g>

        <motion.g
          animate={{ y: [0, -6, 0], rotate: [4, -2, 4] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
          style={{ transformOrigin: '168px 48px' }}
        >
          <path
            d="M168 66 C168 66 146 52 146 37 C146 29.5 152 24 159 24 C163.3 24 166.5 26.2 168 29.4 C169.5 26.2 172.7 24 177 24 C184 24 190 29.5 190 37 C190 52 168 66 168 66 Z"
            fill="#DB2777"
            stroke="#6B102E"
            strokeWidth="2.6"
          />
          <ellipse cx="157" cy="35" rx="4" ry="2.2" transform="rotate(-25 157 35)" fill="#FFF9FB" opacity="0.65" />
        </motion.g>

        <circle cx="78" cy="60" r="15" fill="#FFF7F4" stroke="#6B102E" strokeWidth="3.2" />
        <circle cx="78" cy="60" r="8" fill="#FBCFE8" />
        <circle cx="142" cy="60" r="15" fill="#FFF7F4" stroke="#6B102E" strokeWidth="3.2" />
        <circle cx="142" cy="60" r="8" fill="#FBCFE8" />

        <polygon points="110,20 93,56 127,56" fill="#DB2777" stroke="#6B102E" strokeWidth="3" strokeLinejoin="round" />
        <path d="M98 46 L122 46" stroke="#FFDCE6" strokeWidth="3" strokeLinecap="round" />
        <path d="M102 36 L118 36" stroke="#FFF9FB" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="110" cy="18" r="6" fill="#FBBF24" stroke="#6B102E" strokeWidth="2.5" />

        <path
          d="M72 116 C66 158, 82 178, 110 178 C138 178, 154 158, 148 116"
          fill="#FFF7F4"
          stroke="#6B102E"
          strokeWidth="3.2"
          strokeLinejoin="round"
        />
        <ellipse cx="110" cy="150" rx="22" ry="18" fill="#FFEBF1" />
        <path
          d="M110 158 C110 158 100 151 100 144.5 C100 141 102.8 138.5 106 138.5 C108 138.5 109.3 139.6 110 141 C110.7 139.6 112 138.5 114 138.5 C117.2 138.5 120 141 120 144.5 C120 151 110 158 110 158 Z"
          fill="#DB2777"
        />

        <path
          d="M74 134 C60 122, 58 108, 68 104 C75 101, 82 114, 84 124"
          fill="#FFF7F4"
          stroke="#6B102E"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          d="M146 134 C160 122, 162 108, 152 104 C145 101, 138 114, 136 124"
          fill="#FFF7F4"
          stroke="#6B102E"
          strokeWidth="3.2"
          strokeLinecap="round"
        />

        <ellipse cx="90" cy="177" rx="13" ry="8" fill="#FFE8EF" stroke="#6B102E" strokeWidth="3" />
        <ellipse cx="130" cy="177" rx="13" ry="8" fill="#FFE8EF" stroke="#6B102E" strokeWidth="3" />

        <ellipse cx="110" cy="92" rx="40" ry="35" fill="#FFF7F4" stroke="#6B102E" strokeWidth="3.2" />

        <path d="M88 86 Q94 79 100 86" fill="none" stroke="#6B102E" strokeWidth="3" strokeLinecap="round" />
        <path d="M120 86 Q126 79 132 86" fill="none" stroke="#6B102E" strokeWidth="3" strokeLinecap="round" />

        <ellipse cx="110" cy="99" rx="14" ry="10.5" fill="#FFEBF1" />
        <ellipse cx="110" cy="95" rx="4.5" ry="3.2" fill="#6B102E" />
        <path d="M103 101 Q110 108 117 101" fill="none" stroke="#6B102E" strokeWidth="2.8" strokeLinecap="round" />

        <ellipse cx="83" cy="97" rx="6.5" ry="4" fill="#F472B6" opacity="0.55" />
        <ellipse cx="137" cy="97" rx="6.5" ry="4" fill="#F472B6" opacity="0.55" />
      </motion.svg>
    </motion.div>
  );
}
