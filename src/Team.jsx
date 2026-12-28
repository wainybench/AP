// The outline follows the skyline and heads in gal1.avif, in its native 1080 × 810 coordinates.
export default function Team() {
  return <svg className="team" viewBox="0 0 1080 810" aria-hidden="true">
    <defs>
      <clipPath id="sky">
        <path d="M0 0H1080V354L1026 347 1014 338 1019 325 1021 313 1017 307
          Q1018 293 1002 285 Q976 277 965 301 L963 311 970 319 978 344 951 360
          900 348 914 333 917 311 913 301 Q912 285 891 286 Q866 284 865 314
          L868 332 876 351 826 365 773 353 770 343 776 310 770 301 766 304
          Q757 291 735 306 L730 321 737 354 707 356 674 346 681 309
          Q682 291 661 297 Q637 298 643 319 L649 350 612 365 596 355
          Q612 315 580 315 Q559 319 567 348 L542 347 518 345 511 336
          Q531 316 514 309 L510 299 Q493 288 482 302 L479 310 Q471 321 485 337
          L480 346 433 340 404 326 403 316 408 298 405 294 406 284
          Q404 265 383 271 Q370 274 372 294 L368 297 374 319 368 327
          345 335 302 338 300 329 Q321 321 302 303 Q302 282 273 294
          L263 306 Q252 323 270 331 L265 345 212 345 198 334 204 300
          Q202 283 178 286 Q156 288 160 304 L164 326 129 327 115 330
          Q115 305 89 308 Q70 308 69 327 L0 319Z"/>
      </clipPath>
      <linearGradient id="shade" x2="0" y2="1">
        <stop stopColor="var(--dark)" stopOpacity=".94"/>
        <stop offset=".4" stopColor="var(--forest)" stopOpacity=".36"/>
        <stop offset=".57" stopColor="var(--dark)" stopOpacity=".05"/>
        <stop offset="1" stopColor="var(--dark)"/>
      </linearGradient>
    </defs>
    <image style={{filter: "grayscale(.82) sepia(.24) contrast(1.08)"}} href="gal1.avif" width="1080" height="810"/>
    <rect width="1080" height="810" fill="url(#shade)"/>
    <g clipPath="url(#sky)">
      <g className="title-scroll">
        <text className="wordmark" y="326" x="540" textAnchor="middle" textLength="843" lengthAdjust="spacingAndGlyphs"
        fill="var(--cream)">AERO<tspan fill="var(--accent)"> JC</tspan></text>
      </g>
    </g>
  </svg>
}
