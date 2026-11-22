const v = (name) => `rgb(var(--${name}) / <alpha-value>)`

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      // Every theme colour is a CSS variable (RGB triplet) so a "gear" can swap
      // the whole palette at once: see :root and [data-gear='gear5'] in index.css.
      colors: {
        ink: v('ink'), // lines + text (near-black brown; moonlight lavender in Gear 5)
        parchment: v('parchment'), // aged paper surface
        parch2: v('parch2'),
        parch3: v('parch3'),
        cream: v('cream'), // lighter card surface
        butter: v('butter'), // highlighted card surface
        abyss: v('abyss'), // always-dark bands (footer, intro)
        blood: v('blood'), // One Piece red
        gold: v('gold'), // treasure gold
        ocean: v('ocean'), // sea blue (violet in Gear 5)
        hero: v('hero'),
        pow: v('pow'), // highlighter yellow
        leaf: v('leaf'),
        coal: '#1a1410', // fixed dark text for bright (yellow/gold) chips in every gear
      },
      fontFamily: {
        bangers: ['Bangers', 'cursive'],
        anton: ['Anton', 'sans-serif'],
        wanted: ['"Special Elite"', 'monospace'],
        body: ['Outfit', 'system-ui', 'sans-serif'],
        poster: ['"Rozha One"', 'Georgia', 'serif'],
        oldstd: ['"Old Standard TT"', 'Georgia', 'serif'],
        fell: ['"IM Fell English SC"', 'Georgia', 'serif'],
        fellit: ['"IM Fell English"', 'Georgia', 'serif'],
      },
      boxShadow: {
        comic: '5px 5px 0 rgb(var(--shade))',
        comiclg: '9px 9px 0 rgb(var(--shade))',
        comicxl: '14px 14px 0 rgb(var(--shade))',
        pow: '5px 5px 0 rgb(var(--blood))',
      },
      dropShadow: {
        ink: '3px 3px 0 rgb(var(--shade))',
      },
      keyframes: {
        floaty: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-14px)' },
        },
        driftbg: {
          '0%': { backgroundPosition: '0 0' },
          '100%': { backgroundPosition: '24px 24px' },
        },
        wobble: {
          '0%,100%': { transform: 'rotate(-2deg)' },
          '50%': { transform: 'rotate(2deg)' },
        },
        popin: {
          '0%': { transform: 'scale(0) rotate(-12deg)', opacity: '0' },
          '70%': { transform: 'scale(1.15) rotate(4deg)', opacity: '1' },
          '100%': { transform: 'scale(1) rotate(-4deg)', opacity: '1' },
        },
        ticker: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        tickerrev: {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0)' },
        },
        drift: {
          '0%': { transform: 'translateX(-30vw)' },
          '100%': { transform: 'translateX(110vw)' },
        },
        scan: {
          '0%': { transform: 'translateY(-110%)' },
          '60%,100%': { transform: 'translateY(330%)' },
        },
        sail: {
          '0%': { transform: 'translateX(-25vw)' },
          '100%': { transform: 'translateX(105vw)' },
        },
        sway: {
          '0%,100%': { transform: 'rotate(-0.8deg)' },
          '50%': { transform: 'rotate(0.8deg)' },
        },
        rock: {
          '0%,100%': { transform: 'translateY(0) rotate(-3deg)' },
          '50%': { transform: 'translateY(-5px) rotate(3deg)' },
        },
        flap: {
          '0%,100%': { transform: 'scaleY(1)' },
          '50%': { transform: 'scaleY(0.45)' },
        },
        twinkle: {
          '0%,100%': { opacity: '0.15', transform: 'scale(0.6)' },
          '50%': { opacity: '1', transform: 'scale(1)' },
        },
      },
      animation: {
        floaty: 'floaty 6s ease-in-out infinite',
        driftbg: 'driftbg 3s linear infinite',
        wobble: 'wobble 4s ease-in-out infinite',
        popin: 'popin 0.45s cubic-bezier(.18,1.4,.4,1) both',
        ticker: 'ticker 22s linear infinite',
        'ticker-rev': 'tickerrev 26s linear infinite',
        drift: 'drift 80s linear infinite',
        scan: 'scan 5s ease-in-out infinite',
        sail: 'sail 45s linear infinite',
        sway: 'sway 6s ease-in-out infinite',
        rock: 'rock 3.2s ease-in-out infinite',
        flap: 'flap 0.9s ease-in-out infinite',
        twinkle: 'twinkle 3.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
