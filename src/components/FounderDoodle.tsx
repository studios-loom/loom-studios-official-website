import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

export function FounderDoodle() {
  const [isEngaged, setIsEngaged] = useState(false);
  const [badgeHovered, setBadgeHovered] = useState(false);
  const [mugHovered, setMugHovered] = useState(false);
  const [cupHovered, setCupHovered] = useState(false);
  const lastPointerTypeRef = useRef<string>('mouse');

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    lastPointerTypeRef.current = e.pointerType;
    if (e.pointerType === 'mouse') {
      setIsEngaged(true);
    }
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse') {
      setIsEngaged(false);
      setBadgeHovered(false);
      setMugHovered(false);
      setCupHovered(false);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    lastPointerTypeRef.current = e.pointerType;
  };

  const handleClick = () => {
    // Allow tap/touch toggle on mobile and click toggle on non-mouse inputs
    if (lastPointerTypeRef.current !== 'mouse') {
      setIsEngaged((prev) => !prev);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setIsEngaged((prev) => !prev);
    }
  };

  const steamBaseDuration = mugHovered ? 1.35 : 2.35;

  return (
    <div
      role="group"
      tabIndex={0}
      aria-label="Interactive illustration of Rayyan, founder of Loom Studios. Hover, tap, or press Enter to greet him."
      aria-pressed={isEngaged}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={handlePointerLeave}
      onPointerDown={handlePointerDown}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      className="relative w-full max-w-[340px] sm:max-w-[400px] lg:max-w-[460px] mx-auto pt-2 outline-none focus-visible:outline-1 focus-visible:outline-accent focus-visible:outline-offset-4 cursor-pointer select-none"
    >
      {/* Reserved-height Speech Bubble Zone (zero layout shift on engage/leave) */}
      <div className="relative flex flex-col items-start justify-end gap-2.5 pl-8 sm:pl-20 lg:pl-24 mb-3 lg:mb-4 min-h-[156px] sm:min-h-[168px] lg:min-h-[178px]">
        {/* Idle Hint while working */}
        <AnimatePresence>
          {!isEngaged && (
            <motion.p
              key="engage-hint"
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[11px] tracking-[0.06em] text-olive/90"
            >
              [ Hover / tap to say hi ]
            </motion.p>
          )}
        </AnimatePresence>

        {/* Sequential Comic Speech Bubbles (tight unified vertical stack above/slightly right of Rayyan) */}
        <AnimatePresence>
          {isEngaged && (
            <motion.div
              key="bubble-1"
              initial={{ opacity: 0, scale: 0.92, y: 8 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
                transition: {
                  type: 'spring',
                  stiffness: 420,
                  damping: 26,
                  mass: 0.75,
                  delay: 0.34,
                },
              }}
              exit={{
                opacity: 0,
                scale: 0.94,
                y: 6,
                transition: { duration: 0.16, ease: [0.4, 0, 1, 1] },
              }}
              whileHover={{ y: -3, x: 2 }}
              style={{ transformOrigin: 'bottom left' }}
              className="relative ml-0"
            >
              <div className="comic-bubble comic-bubble-interactive relative px-3.5 py-2 sm:px-4 sm:py-2.5">
                <p className="font-sans text-[0.9375rem] sm:text-[1.03rem] font-semibold text-ink leading-snug whitespace-nowrap">
                  Hey, I am your assistant.
                </p>
                <svg
                  aria-hidden="true"
                  width="14"
                  height="11"
                  viewBox="0 0 14 11"
                  className="absolute -bottom-[10px] left-7"
                >
                  <polygon points="1,0 14,0 5,10" fill="#E5DFCB" />
                  <polyline
                    points="1,0 5,10 14,0"
                    fill="none"
                    stroke="#4A5256"
                    strokeWidth="1.5"
                    strokeLinejoin="miter"
                  />
                </svg>
              </div>
            </motion.div>
          )}

          {isEngaged && (
            <motion.div
              key="bubble-2"
              initial={{ opacity: 0, scale: 0.92, y: 8 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
                transition: {
                  type: 'spring',
                  stiffness: 420,
                  damping: 26,
                  mass: 0.75,
                  delay: 0.96,
                },
              }}
              exit={{
                opacity: 0,
                scale: 0.94,
                y: 6,
                transition: { duration: 0.16, ease: [0.4, 0, 1, 1] },
              }}
              whileHover={{ y: -3, x: 2 }}
              style={{ transformOrigin: 'bottom left' }}
              className="relative ml-2.5"
            >
              <div className="comic-bubble comic-bubble-interactive relative px-3.5 py-2 sm:px-4 sm:py-2.5">
                <p className="font-sans text-[0.9rem] sm:text-[0.98rem] font-medium text-ink leading-snug whitespace-nowrap">
                  Stuck in notes or Figma?
                </p>
                <svg
                  aria-hidden="true"
                  width="14"
                  height="11"
                  viewBox="0 0 14 11"
                  className="absolute -bottom-[10px] left-9"
                >
                  <polygon points="1,0 14,0 5,10" fill="#E5DFCB" />
                  <polyline
                    points="1,0 5,10 14,0"
                    fill="none"
                    stroke="#4A5256"
                    strokeWidth="1.5"
                    strokeLinejoin="miter"
                  />
                </svg>
              </div>
            </motion.div>
          )}

          {isEngaged && (
            <motion.div
              key="bubble-3"
              initial={{ opacity: 0, scale: 0.92, y: 8 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
                transition: {
                  type: 'spring',
                  stiffness: 420,
                  damping: 26,
                  mass: 0.75,
                  delay: 1.6,
                },
              }}
              exit={{
                opacity: 0,
                scale: 0.94,
                y: 6,
                transition: { duration: 0.16, ease: [0.4, 0, 1, 1] },
              }}
              whileHover={{ y: -3, x: 2 }}
              style={{ transformOrigin: 'bottom left' }}
              className="relative ml-5"
            >
              <div className="comic-bubble comic-bubble-interactive relative px-3.5 py-2 sm:px-4 sm:py-2.5">
                <p className="font-mono text-[0.76rem] sm:text-[0.86rem] font-semibold text-ink leading-snug whitespace-nowrap">
                  Bring the spec. We&rsquo;ll ship it.
                </p>
                <svg
                  aria-hidden="true"
                  width="14"
                  height="11"
                  viewBox="0 0 14 11"
                  className="absolute -bottom-[10px] left-10"
                >
                  <polygon points="1,0 14,0 5,10" fill="#E5DFCB" />
                  <polyline
                    points="1,0 5,10 14,0"
                    fill="none"
                    stroke="#4A5256"
                    strokeWidth="1.5"
                    strokeLinejoin="miter"
                  />
                </svg>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Flat Minimalist Line-Art Doodle of Founder at Desk */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="w-full overflow-hidden pb-1"
      >
        <svg
          viewBox="0 0 420 250"
          className="w-full h-auto block overflow-hidden"
          role="img"
          aria-label="Minimalist ink line-art doodle of Rayyan, founder of Loom Studios, sitting with a laptop and coffee mug"
        >
          {/* Editorial sketchbook corner ticks */}
          <path
            d="M 14 26 L 14 14 L 26 14"
            fill="none"
            stroke="#A29E8E"
            strokeWidth="1.25"
          />
          <path
            d="M 394 14 L 406 14 L 406 26"
            fill="none"
            stroke="#A29E8E"
            strokeWidth="1.25"
          />

          {/* Desk baseline */}
          <line
            x1="28"
            y1="230"
            x2="396"
            y2="230"
            stroke="#4A5256"
            strokeWidth="2"
            strokeLinecap="round"
          />
          {/* Subtle hatch marks under desk edge */}
          <line x1="56" y1="236" x2="48" y2="244" stroke="#A29E8E" strokeWidth="1.2" />
          <line x1="72" y1="236" x2="64" y2="244" stroke="#A29E8E" strokeWidth="1.2" />
          <line x1="88" y1="236" x2="80" y2="244" stroke="#A29E8E" strokeWidth="1.2" />
          <line x1="342" y1="236" x2="334" y2="244" stroke="#A29E8E" strokeWidth="1.2" />
          <line x1="358" y1="236" x2="350" y2="244" stroke="#A29E8E" strokeWidth="1.2" />

          {/* === ID BADGE / CALENDAR CARD (swings gently from top clip on hover) === */}
          <motion.g
            onMouseEnter={() => setBadgeHovered(true)}
            onMouseLeave={() => setBadgeHovered(false)}
            animate={{ rotate: badgeHovered ? [-3, 2, 0] : 0 }}
            transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
            style={{ transformBox: 'fill-box', originX: 0.5, originY: 0, transformOrigin: 'top center' }}
            className="cursor-pointer"
          >
            <rect
              x="40"
              y="40"
              width="66"
              height="50"
              fill="#E5DFCB"
              stroke="#4A5256"
              strokeWidth="1.5"
            />
            <line x1="40" y1="52" x2="106" y2="52" stroke="#4A5256" strokeWidth="1.25" />
            <text
              x="73"
              y="48.5"
              textAnchor="middle"
              fontFamily="'IBM Plex Mono', monospace"
              fontSize="6"
              fill="#4A5256"
              letterSpacing="0.1em"
            >
              LOOM STD.
            </text>
            <rect x="48" y="60" width="24" height="22" fill="#8FA1A6" opacity="0.55" />
            <line x1="78" y1="62" x2="98" y2="62" stroke="#615D53" strokeWidth="1.5" />
            <line x1="78" y1="70" x2="94" y2="70" stroke="#615D53" strokeWidth="1.5" />
            <line x1="78" y1="78" x2="97" y2="78" stroke="#615D53" strokeWidth="1.5" />
            <rect
              x="64"
              y="34"
              width="18"
              height="8"
              fill="#DBD4BD"
              stroke="#4A5256"
              strokeWidth="1.2"
            />
          </motion.g>

          {/* === PENCIL & RULER CUP (playful opposing wiggle/nudge on hover) === */}
          <g
            onMouseEnter={() => setCupHovered(true)}
            onMouseLeave={() => setCupHovered(false)}
            className="cursor-pointer"
          >
            {/* Invisible hover hit buffer covering tools + cup */}
            <rect x="342" y="160" width="44" height="72" fill="transparent" />

            {/* Pencil */}
            <motion.g
              animate={
                cupHovered
                  ? { y: -3, rotate: -6 }
                  : { y: 0, rotate: 0 }
              }
              transition={{ type: 'spring', stiffness: 420, damping: 18 }}
              style={{ transformBox: 'fill-box', originX: 0.5, originY: 1, transformOrigin: 'bottom center' }}
            >
              <line
                x1="358"
                y1="198"
                x2="350"
                y2="169"
                stroke="#4A5256"
                strokeWidth="1.75"
                strokeLinecap="round"
              />
              <polygon points="349,164 353,170 347,172" fill="#4A5256" />
            </motion.g>

            {/* Ruler */}
            <motion.g
              animate={
                cupHovered
                  ? { y: -3, rotate: 6 }
                  : { y: 0, rotate: 0 }
              }
              transition={{ type: 'spring', stiffness: 420, damping: 18 }}
              style={{ transformBox: 'fill-box', originX: 0.5, originY: 1, transformOrigin: 'bottom center' }}
            >
              <rect
                x="363"
                y="170"
                width="9"
                height="28"
                transform="rotate(9 367 184)"
                fill="#8FA1A6"
                stroke="#4A5256"
                strokeWidth="1.4"
              />
            </motion.g>

            {/* Cup front */}
            <path
              d="M 348 230 L 352 198 L 376 198 L 380 230"
              fill="#E5DFCB"
              stroke="#4A5256"
              strokeWidth="1.75"
              strokeLinejoin="round"
            />
          </g>

          {/* === SUBTLE AMBIENT FLOATING SKETCH MARKS (x, o, ^) === */}
          <motion.path
            d="M 322 56 L 332 48 M 332 56 L 322 48"
            stroke="#8FA1A6"
            strokeWidth="1.75"
            strokeLinecap="round"
            animate={{ y: [-1.5, 1.5, -1.5] }}
            transition={{ duration: 4.1, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.circle
            cx="352"
            cy="78"
            r="3"
            fill="none"
            stroke="#615D53"
            strokeWidth="1.5"
            animate={{ y: [1.5, -1.5, 1.5] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
          />
          <motion.path
            d="M 136 38 L 140 30 L 144 38"
            fill="none"
            stroke="#A29E8E"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            animate={{ y: [-1.5, 1.5, -1.5] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
          />

          {/* === FOUNDER CHARACTER (centered at x=212) === */}
          {/* Crewneck sweater torso & shoulders */}
          <path
            d="M 176 148 L 248 148 C 272 153, 286 174, 290 212 L 290 230 L 134 230 L 134 212 C 138 174, 152 153, 176 148 Z"
            fill="#E5DFCB"
            stroke="#4A5256"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />
          {/* Collar rib */}
          <path
            d="M 188 148 C 198 164, 226 164, 236 148"
            fill="none"
            stroke="#4A5256"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Working arms (visible when laptop is open, smoothly tuck inward when engaged) */}
          <motion.g
            initial={false}
            animate={{
              opacity: isEngaged ? 0 : 1,
            }}
            transition={{
              duration: isEngaged ? 0.18 : 0.28,
              delay: isEngaged ? 0.08 : 0.14,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {/* Inner right sleeve */}
            <path
              d="M 262 182 C 266 196, 267 210, 266 222"
              fill="none"
              stroke="#4A5256"
              strokeWidth="2.0"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Right wrist cuff */}
            <path
              d="M 266 218 C 274 216, 282 216, 289 218"
              fill="none"
              stroke="#4A5256"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Simplified rounded right hand resting casually on desk beside laptop */}
            <path
              d="M 265 229 C 265 221, 270 217, 277 217 C 284 217, 289 221, 289 229 Z"
              fill="#DBD4BD"
              stroke="#4A5256"
              strokeWidth="2.0"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Inner left sleeve */}
            <path
              d="M 162 182 C 158 196, 157 210, 158 222"
              fill="none"
              stroke="#4A5256"
              strokeWidth="2.0"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Left wrist cuff */}
            <path
              d="M 135 218 C 142 216, 150 216, 158 218"
              fill="none"
              stroke="#4A5256"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Simplified rounded left hand resting casually on edge of desk/laptop */}
            <path
              d="M 135 229 C 135 221, 140 217, 147 217 C 154 217, 159 221, 159 229 Z"
              fill="#DBD4BD"
              stroke="#4A5256"
              strokeWidth="2.0"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </motion.g>

          {/* Subtle shoulder stitch cues */}
          <path
            d="M 168 158 C 166 164, 165 170, 164 176"
            fill="none"
            stroke="#A29E8E"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
          <path
            d="M 256 158 C 258 166, 260 174, 262 182"
            fill="none"
            stroke="#A29E8E"
            strokeWidth="1.35"
            strokeLinecap="round"
          />

          {/* Neck */}
          <path
            d="M 200 129 L 200 152 M 224 129 L 224 152"
            fill="none"
            stroke="#4A5256"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Head */}
          <path
            d="M 178 88 C 178 60, 246 60, 246 88 C 246 122, 232 134, 212 134 C 192 134, 178 122, 178 88 Z"
            fill="#DBD4BD"
            stroke="#4A5256"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />

          {/* Ears */}
          <path
            d="M 178 92 C 170 92, 169 106, 179 108"
            fill="#DBD4BD"
            stroke="#4A5256"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M 246 92 C 254 92, 255 106, 245 108"
            fill="#DBD4BD"
            stroke="#4A5256"
            strokeWidth="2"
            strokeLinecap="round"
          />

          {/* Hair */}
          <path
            d="M 176 90 C 172 66, 188 46, 215 46 C 238 46, 253 60, 248 89 C 243 75, 234 70, 221 72 C 208 74, 196 67, 186 76 C 181 80, 179 85, 176 90 Z"
            fill="#4A5256"
            stroke="#4A5256"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />

          {/* Round eyeglasses */}
          <circle cx="199" cy="96" r="10.5" fill="none" stroke="#4A5256" strokeWidth="1.8" />
          <circle cx="226" cy="96" r="10.5" fill="none" stroke="#4A5256" strokeWidth="1.8" />
          <path d="M 209.5 96 L 215.5 96" stroke="#4A5256" strokeWidth="1.8" />
          <path d="M 179 94 L 188.5 95" stroke="#4A5256" strokeWidth="1.8" />
          <path d="M 236.5 95 L 246 94" stroke="#4A5256" strokeWidth="1.8" />

          {/* Dynamic Eyes (looking down at laptop when working -> up at visitor when engaged) */}
          <motion.g
            animate={{ y: isEngaged ? -0.5 : 3 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <circle cx="199" cy="96" r="2.2" fill="#4A5256" />
            <circle cx="226" cy="96" r="2.2" fill="#4A5256" />
          </motion.g>

          {/* Dynamic Eyebrows (focused when working -> lifted friendly greeting when engaged) */}
          <motion.g
            animate={{ y: isEngaged ? -2 : 1.5 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <path
              d="M 191 82 Q 199 79 206 82"
              fill="none"
              stroke="#4A5256"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
            <path
              d="M 219 82 Q 226 79 234 82"
              fill="none"
              stroke="#4A5256"
              strokeWidth="1.75"
              strokeLinecap="round"
            />
          </motion.g>

          {/* Nose */}
          <path
            d="M 212 100 L 210 110 L 215 110"
            fill="none"
            stroke="#4A5256"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Dynamic Mouth (small calm smile when working -> warm welcoming grin when engaged) */}
          <motion.path
            initial={false}
            animate={{
              d: isEngaged
                ? 'M 200 116 Q 212 127 224 115'
                : 'M 205 119 Q 212 122 219 119',
            }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            fill="none"
            stroke="#4A5256"
            strokeWidth="1.9"
            strokeLinecap="round"
          />

          {/* === LAPTOP (lid folds shut onto base when engaged) === */}
          <g>
            <motion.rect
              x="166"
              width="92"
              rx="2"
              fill="#8FA1A6"
              stroke="#4A5256"
              strokeWidth="2.1"
              initial={false}
              animate={{
                y: isEngaged ? 217 : 180,
                height: isEngaged ? 8 : 48,
              }}
              transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
            />
            <motion.g
              initial={false}
              animate={{
                opacity: isEngaged ? 0 : 1,
                y: isEngaged ? 24 : 0,
              }}
              transition={{
                opacity: { duration: isEngaged ? 0.14 : 0.22, delay: isEngaged ? 0 : 0.14 },
                y: { duration: 0.35, ease: [0.4, 0, 0.2, 1] },
              }}
            >
              <rect
                x="203"
                y="195"
                width="18"
                height="18"
                fill="none"
                stroke="#4A5256"
                strokeWidth="1.75"
              />
              <line x1="203" y1="204" x2="221" y2="204" stroke="#E5DFCB" strokeWidth="1.75" />
              <line x1="212" y1="195" x2="212" y2="213" stroke="#4A5256" strokeWidth="1.75" />
            </motion.g>
          </g>
          {/* Laptop base lip (remains visible when lid folds closed) */}
          <rect x="158" y="224" width="108" height="6" fill="#4A5256" />

          {/* === CROSSED FOREARMS & HANDS ON TOP OF CLOSED LAPTOP LID (higher SVG draw order than lid) === */}
          <motion.g
            initial={false}
            animate={{
              opacity: isEngaged ? 1 : 0,
              y: isEngaged ? 0 : 8,
            }}
            transition={{
              opacity: {
                duration: isEngaged ? 0.28 : 0.14,
                delay: isEngaged ? 0.24 : 0,
                ease: [0.22, 1, 0.36, 1],
              },
              y: {
                duration: isEngaged ? 0.32 : 0.16,
                delay: isEngaged ? 0.22 : 0,
                ease: [0.22, 1, 0.36, 1],
              },
            }}
            style={{ pointerEvents: 'none' }}
          >
            {/* Subtle contact crease resting directly on closed #8FA1A6 lid */}
            <line
              x1="176"
              y1="221.5"
              x2="248"
              y2="221.5"
              stroke="#4A5256"
              strokeWidth="1.25"
              strokeLinecap="round"
              opacity="0.55"
            />

            {/* Folded left forearm sweeping smoothly from sweater edge across left side of closed lid */}
            <motion.g
              initial={false}
              animate={{ x: isEngaged ? 0 : -14 }}
              transition={{
                duration: 0.32,
                delay: isEngaged ? 0.22 : 0,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <path
                d="M 135 229 C 136 210, 146 201, 166 201 L 195 204 L 195 220 L 154 224 C 144 225, 138 227, 135 229 Z"
                fill="#E5DFCB"
                stroke="#4A5256"
                strokeWidth="2.0"
                strokeLinejoin="round"
              />
              {/* Left wrist cuff */}
              <path
                d="M 192 204 C 194 209, 194 215, 192 220"
                fill="none"
                stroke="#4A5256"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              {/* Rounded left hand resting across center-left of lid */}
              <path
                d="M 193 205 C 205 203, 215 206, 219 212 C 220 216, 215 220, 206 220 L 193 220 Z"
                fill="#DBD4BD"
                stroke="#4A5256"
                strokeWidth="1.95"
                strokeLinejoin="round"
              />
            </motion.g>

            {/* Folded right forearm sweeping smoothly from sweater edge across right side of closed lid */}
            <motion.g
              initial={false}
              animate={{ x: isEngaged ? 0 : 14 }}
              transition={{
                duration: 0.32,
                delay: isEngaged ? 0.22 : 0,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <path
                d="M 289 229 C 288 210, 278 201, 258 201 L 229 204 L 229 220 L 270 224 C 280 225, 286 227, 289 229 Z"
                fill="#E5DFCB"
                stroke="#4A5256"
                strokeWidth="2.0"
                strokeLinejoin="round"
              />
              {/* Right wrist cuff */}
              <path
                d="M 232 204 C 230 209, 230 215, 232 220"
                fill="none"
                stroke="#4A5256"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              {/* Rounded right hand resting neatly over the left hand on lid center */}
              <path
                d="M 231 205 C 219 203, 209 206, 206 212 C 205 217, 211 220, 220 220 L 231 220 Z"
                fill="#DBD4BD"
                stroke="#4A5256"
                strokeWidth="1.95"
                strokeLinejoin="round"
              />
            </motion.g>
          </motion.g>

          {/* === COFFEE MUG & CONTINUOUS RISING STEAM (lifts/tilts on hover) === */}
          <g
            onMouseEnter={() => setMugHovered(true)}
            onMouseLeave={() => setMugHovered(false)}
            className="cursor-pointer"
          >
            {/* Hover hit area */}
            <rect x="302" y="164" width="44" height="68" fill="transparent" />

            {/* Realistic continuous rising steam above mug */}
            <motion.g
              animate={{ y: mugHovered ? -3 : 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              <motion.path
                key={`steam-a-${mugHovered ? 'fast' : 'normal'}`}
                d="M 315 188 C 312 182, 318 177, 315 171"
                fill="none"
                stroke="#4A5256"
                strokeWidth="1.7"
                strokeLinecap="round"
                initial={{ y: 4, x: 0, opacity: 0 }}
                animate={{
                  y: [4, -5, -14],
                  x: [0, 2.5, -1],
                  opacity: [0, 0.68, 0],
                }}
                transition={{
                  duration: steamBaseDuration,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: 0,
                }}
              />
              <motion.path
                key={`steam-b-${mugHovered ? 'fast' : 'normal'}`}
                d="M 326 186 C 323 180, 329 175, 326 168"
                fill="none"
                stroke="#4A5256"
                strokeWidth="1.65"
                strokeLinecap="round"
                initial={{ y: 4, x: 0, opacity: 0 }}
                animate={{
                  y: [4, -6, -15],
                  x: [0, -2, 1.5],
                  opacity: [0, 0.62, 0],
                }}
                transition={{
                  duration: steamBaseDuration + 0.25,
                  repeat: Infinity,
                  ease: 'easeInOut',
                  delay: mugHovered ? 0.55 : 0.9,
                }}
              />
            </motion.g>

            {/* Mug body */}
            <motion.g
              animate={mugHovered ? { y: -3, rotate: -4 } : { y: 0, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 360, damping: 20 }}
              style={{ transformBox: 'fill-box', originX: 0.5, originY: 1, transformOrigin: 'bottom center' }}
            >
              <rect
                x="306"
                y="194"
                width="28"
                height="36"
                rx="2"
                fill="#E5DFCB"
                stroke="#4A5256"
                strokeWidth="2"
              />
              <rect x="307" y="206" width="26" height="12" fill="#8FA1A6" />
              <line x1="306" y1="206" x2="334" y2="206" stroke="#4A5256" strokeWidth="1.4" />
              <line x1="306" y1="218" x2="334" y2="218" stroke="#4A5256" strokeWidth="1.4" />
              <path
                d="M 334 202 C 345 202, 345 222, 334 222"
                fill="none"
                stroke="#4A5256"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </motion.g>
          </g>
        </svg>
      </motion.div>
    </div>
  );
}
