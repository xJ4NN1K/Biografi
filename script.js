// ===================== NEBULA CANVAS =====================
const canvas = document.getElementById('nebula-canvas');
const ctx = canvas.getContext('2d');
let width, height;
let particles = [];
let mouse = { x: -1000, y: -1000 };

function resize() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
  initParticles();
}

window.addEventListener('resize', resize);
window.addEventListener('mousemove', (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
});

class Particle {
  constructor() {
    this.x = Math.random() * width;
    this.y = Math.random() * height;
    this.vx = (Math.random() - 0.5) * 0.4;
    this.vy = (Math.random() - 0.5) * 0.4;
    this.radius = Math.random() * 1.5 + 0.5;
    this.baseAlpha = Math.random() * 0.5 + 0.1;
    this.alpha = this.baseAlpha;
    this.twinkleSpeed = Math.random() * 0.02 + 0.005;
    this.twinkleDir = 1;
    const colors = ['255, 255, 255', '120, 180, 255', '180, 120, 255', '255, 150, 200'];
    this.color = colors[Math.floor(Math.random() * colors.length)];
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    const dx = mouse.x - this.x;
    const dy = mouse.y - this.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    if (dist < 150) {
      const force = (150 - dist) / 150;
      this.x -= (dx / dist) * force * 2;
      this.y -= (dy / dist) * force * 2;
    }
    if (this.x < 0) this.x = width;
    if (this.x > width) this.x = 0;
    if (this.y < 0) this.y = height;
    if (this.y > height) this.y = 0;
    this.alpha += this.twinkleSpeed * this.twinkleDir;
    if (this.alpha > this.baseAlpha + 0.3) this.twinkleDir = -1;
    if (this.alpha < this.baseAlpha - 0.1) this.twinkleDir = 1;
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${this.color}, ${this.alpha})`;
    ctx.fill();
  }
}

function initParticles() {
  particles = [];
  const particleCount = Math.floor((width * height) / 10000);
  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }
}

function animate() {
  ctx.clearRect(0, 0, width, height);
  ctx.globalCompositeOperation = 'lighter';
  particles.forEach(p => { p.update(); p.draw(); });
  requestAnimationFrame(animate);
}

resize();
animate();

// ===================== ICONS FÜR LINKS =====================
const SVG_ICONS = {
  youtube: `<path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>`,
  twitch: `<path d="M11.571 4.714h1.715v5.143H11.57zm4.715 0H18v5.143h-1.714zM6 0L1.714 4.286v15.428h5.143V24l4.286-4.286h3.428L22.286 12V0zm14.571 11.143l-3.428 3.428h-3.429l-3 3v-3H6.857V1.714h13.714Z"/>`,
  github: `<path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>`,
  link: `<path d="M3.9 12c0-1.71 1.39-3.1 3.1-3.1h4V7H7c-2.76 0-5 2.24-5 5s2.24 5 5 5h4v-1.9H7c-1.71 0-3.1-1.39-3.1-3.1zM8 13h8v-2H8v2zm9-6h-4v1.9h4c1.71 0 3.1 1.39 3.1 3.1s-1.39 3.1-3.1 3.1h-4V17h4c2.76 0 5-2.24 5-5s-2.24-5-5-5z"/>`,
  streamelements: `<path d="M12 2L3 8.5l9 13.5 9-13.5L12 2zm0 2.6l6.3 4.55L12 18.4 5.7 9.15 12 4.6z"/>`,
  folder: `<path d="M10 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z"/>`, // NEU
  NRCSkinView: `<path d="M595.5 73C632.33 111.83 669.17 150.67 706 189.5C704.34 192.83 691.74 205.67 688.31 206.81C683.57 208.39 674.29 206.79 669.47 206.03C665.36 205.39 660.67 206 656.5 206C651.64 206 647.18 205.43 642.5 205C634.11 204.24 625.73 205.32 617.47 204.03C609.28 202.75 600.63 204.31 592.47 203.03C585.33 201.91 577.7 203.65 570.5 203C569.02 202.87 567.9 202.26 566.47 202.03C559.75 200.98 552.31 202.22 545.5 202C542.03 201.89 539.52 200.8 536 201.5C542.71 205.01 557.94 222.13 563 228.5C567.37 234 573.63 238 578 243.5C583.1 249.92 589.89 255.06 595 261.5C600.11 267.93 606.14 273.64 612 279.5C603.83 287.33 595.67 295.17 587.5 303C582.96 302.02 581.6 298.1 578.5 295C571.46 287.96 564.97 280.47 558 273.5C529.82 245.32 503.53 215.2 476 186.5C481.48 181.02 486.76 175 492.97 170.47C494.24 169.54 495.15 167.7 496.69 167.19C501.43 165.61 510.71 167.21 515.53 167.97C524.04 169.3 533.05 167.64 541.53 168.97C549.01 170.14 556.99 167.86 564.47 169.03C573.05 170.38 581.78 169.21 590.5 170C591.98 170.13 593.1 170.74 594.53 170.97C600.87 171.96 608.08 170.97 614.5 171C616.78 171.01 618.39 171.63 620.53 171.97C624.75 172.63 629.25 171.37 633.47 172.03C637.22 172.62 640.13 173.27 644 172.5C636.04 166.04 628.39 158.54 622 150.5C617.34 144.63 610.66 140.37 606 134.5C600.9 128.08 594.11 122.94 589 116.5C583.61 109.71 577.19 103.69 571 97.5C579.17 89.33 587.33 81.17 595.5 73ZM456.5 153C457.83 154 459.17 155 460.5 156C463.54 154.09 464.4 153.9 467 156.5C465.83 158 464.67 159.5 463.5 161C461.8 159.3 461.25 158.54 459 158.5C457.88 161.14 459.94 163.39 462 165.5C466.99 170.6 470.99 176.49 476 181.5C474.5 182.67 473 183.83 471.5 185C468.67 181.52 465.79 178.01 463 174.5C461.69 172.85 459.78 171.67 458.53 169.97C456.61 167.34 455.35 164.55 452 164.5C449.94 169.37 455.04 167.46 449.5 173C448.33 171.83 447.17 170.67 446 169.5C448.17 165.35 450.32 166.82 446 162.5C449.5 159.33 453 156.17 456.5 153ZM438.5 169C442.89 171.2 446.62 176.98 449.53 180.97C452.41 184.92 457.48 189.98 461 193.5C459.5 194.67 458 195.83 456.5 197C455.5 196 454.5 195 453.5 194C452.5 195 451.5 196 450.5 197C449.5 196 448.5 195 447.5 194C446.17 194.67 444.83 195.33 443.5 196C440.5 192.67 437.5 189.33 434.5 186C433.62 186.88 432.02 187.94 432.22 189.34C432.48 191.18 435.88 193.09 437 194.5C440.2 198.52 443.35 202.85 447 206.5C445.5 207.67 444 208.83 442.5 210C435.33 201.5 428.17 193 421 184.5C422.17 183.33 423.33 182.17 424.5 181C425.5 182 426.5 183 427.5 184C428.83 183.33 430.17 182.67 431.5 182C432.5 183 433.5 184 434.5 185C435.5 184 436.5 183 437.5 182C440.83 185.33 444.17 188.67 447.5 192C448.06 191.44 449.62 190.38 449.63 189.5C449.64 188.19 446.9 185.42 446 184.5C442.15 180.57 438.9 176.4 435 172.5C436.17 171.33 437.33 170.17 438.5 169ZM411.5 192C412.83 193 414.17 194 415.5 195C416.83 194 418.17 193 419.5 192C420.33 193.5 421.17 195 422 196.5C419.1 199.4 418.24 198.74 415.5 196C412.33 198.83 409.17 201.67 406 204.5C407.5 206.67 409 208.83 410.5 211C412.83 209.33 415.17 207.67 417.5 206C423.98 209.24 418.36 212.14 415 215.5C416.83 217.67 418.67 219.83 420.5 222C423.67 219.17 426.83 216.33 430 213.5C429.33 212.17 428.67 210.83 428 209.5C429.17 208.33 430.33 207.17 431.5 206C432.67 207.5 433.83 209 435 210.5C434 211.5 433 212.5 432 213.5C432.67 214.83 433.33 216.17 434 217.5C430.83 220.33 427.67 223.17 424.5 226C420.71 225.18 420.18 223.69 416.5 226C411.33 220.17 406.17 214.33 401 208.5C402 207.17 403 205.83 404 204.5C403 203.5 402 202.5 401 201.5C404.5 198.33 408 195.17 411.5 192ZM712.5 193C669.67 293.5 626.83 394 584 494.5C587.44 497.17 593.24 496 597.5 496C608.17 496 618.83 496 629.5 496C657.5 496 685.5 496 713.5 496C722.5 496 731.5 496 740.5 496C745.61 496 751.04 495.51 756 496.5C755.25 499.98 753.71 499.67 751.53 502.03C745.37 508.73 739.02 515.48 732.5 522C729.57 524.93 726.75 528.42 723.5 531C722.55 531.75 721.35 532.14 720.53 533.03C718.48 535.26 716.75 537.8 714.5 540C713.29 541.19 711.64 541.83 710.53 543.03C702.3 551.97 693.68 560.82 685 569.5C680.92 573.58 677.01 578.42 672.5 582C671.55 582.75 670.35 583.14 669.53 584.03C658.12 596.43 646 608.5 634 620.5C630.98 623.52 627.28 626.04 624.53 629.03C611.68 643 598 656.68 584.03 669.53C581.25 672.09 578.79 675.71 576 678.5C565.16 689.34 554.22 700.24 543.03 710.53C542.14 711.35 541.75 712.55 541 713.5C538.73 716.35 535.59 718.17 533.03 720.53C530.34 723 527.34 727.16 524.5 730C518.17 736.33 511.9 742.73 505.5 749C504.29 750.19 502.64 750.83 501.53 752.03C500.27 753.41 499.39 755.11 498 756.5C496.02 758.48 493.34 760.07 491.53 762.03C478.68 776 465 789.68 451.03 802.53C450.14 803.35 449.75 804.55 449 805.5C445.85 809.47 441.59 812.91 438 816.5C428.82 825.68 419.49 834.83 410.03 843.53C409.14 844.35 408.75 845.55 408 846.5C403.85 851.73 398.23 856.27 393.5 861C385.71 868.79 376.1 881.2 366.5 886C409.33 785.5 452.17 685 495 584.5C491.56 581.83 485.76 583 481.5 583C470.83 583 460.17 583 449.5 583C421.5 583 393.5 583 365.5 583C356.5 583 347.5 583 338.5 583C333.39 583 327.96 583.49 323 582.5C323.83 578.67 327.22 576.28 330 573.5C335.5 568 341 562.5 346.5 557C352.64 550.86 358.55 544.31 365 538.5C366.07 537.53 367.51 537.01 368.47 535.97C376.7 527.03 385.32 518.18 394 509.5C398.08 505.42 401.99 500.58 406.5 497C407.45 496.25 408.65 495.86 409.47 494.97C436.52 465.56 465.56 436.52 494.97 409.47C497.75 406.91 500.21 403.29 503 400.5C513.84 389.66 524.78 378.76 535.97 368.47C536.86 367.65 537.25 366.45 538 365.5C542.73 359.55 549.12 354.38 554.5 349C563.33 340.17 572.17 331.33 581 322.5C582.98 320.52 585.66 318.93 587.47 316.97C600.32 303 614 289.32 627.97 276.47C628.86 275.65 629.25 274.45 630 273.5C633.15 269.53 637.41 266.09 641 262.5C650.18 253.32 659.51 244.17 668.97 235.47C669.86 234.65 670.25 233.45 671 232.5C675.15 227.27 680.77 222.73 685.5 218C693.29 210.21 702.9 197.8 712.5 193ZM456.5 205C493.33 243.83 530.17 282.67 567 321.5C557.83 330.33 548.67 339.17 539.5 348C502.67 308.83 465.83 269.67 429 230.5C438.17 222 447.33 213.5 456.5 205ZM396 211.5C395 212.83 394 214.17 393 215.5C397.83 221 402.67 226.5 407.5 232C408.83 231.33 410.17 230.67 411.5 230C412.67 231.17 413.83 232.33 415 233.5C411.5 236.67 408 239.83 404.5 243C403 241.83 401.5 240.67 400 239.5C401 238.5 402 237.5 403 236.5C399.99 230.48 394.3 224.8 389.5 220C388.17 220.67 386.83 221.33 385.5 222C384.33 220.83 383.17 219.67 382 218.5C382.91 216.76 391.12 208.82 393.34 209.22C394.35 209.4 395.32 210.82 396 211.5ZM363.5 235C369.5 242 375.5 249 381.5 256C384.67 253.17 387.83 250.33 391 247.5C390.33 245.83 389.67 244.17 389 242.5C390.17 241.67 391.33 240.83 392.5 240C393.67 241.17 394.83 242.33 396 243.5C392.29 248.07 393.85 246.18 395 251.5C393.37 252.82 385.26 260.3 383.69 259.75C383.01 259.51 381.99 257.6 381.5 257C380.17 258 378.83 259 377.5 260C371.33 252.83 365.17 245.67 359 238.5C360.16 236.28 361.13 235.93 363.5 235ZM419.5 240C421.47 249.85 420 261.39 420 271.5C420 279.83 421.26 289.25 419.97 297.47C419.74 298.9 419.13 300.02 419 301.5C417.75 315.24 419 329.69 419 343.5C457.33 346.5 495.67 349.5 534 352.5C532.34 355.82 529.67 357.1 527 359.5C520.87 365.02 515.06 371.04 509 376.5C506.26 378.96 502.81 384.65 499.31 385.81C496.82 386.64 494.79 385.39 492.47 385.03C489.22 384.52 485.78 385.48 482.53 384.97C481.1 384.74 479.98 384.13 478.5 384C469.73 383.2 461.1 383.38 452.47 382.03C449.22 381.52 445.78 382.48 442.53 381.97C437.24 381.14 431.76 380.86 426.47 380.03C422.9 379.47 419.1 380.53 415.53 379.97C412.1 379.43 409.1 379 405.5 379C407.84 386.01 416.51 391.46 421.5 397C431.41 408 441.48 418.98 452 429.5C443.17 438.33 434.33 447.17 425.5 456C388.67 417.17 351.83 378.33 315 339.5C323.83 330.67 332.67 321.83 341.5 313C356.5 328.67 371.5 344.33 386.5 360C387.92 352.89 386.64 345.51 386 338.5C385.31 330.9 386.69 323.1 386 315.5C385.87 314.02 385.26 312.9 385.03 311.47C384.09 305.46 385 298.59 385 292.5C385 286.68 382.27 279.43 384.19 273.69C385.02 271.19 391.41 266.09 393.5 264C401.8 255.7 411.22 248.28 419.5 240ZM350.5 245C351.5 246 352.5 247 353.5 248C354.83 247.33 356.17 246.67 357.5 246C359.67 248.5 361.83 251 364 253.5C362.5 254.67 361 255.83 359.5 257C357.5 254.67 355.5 252.33 353.5 250C350.33 252.83 347.17 255.67 344 258.5C348.83 264.33 353.67 270.17 358.5 276C361.67 273.17 364.83 270.33 368 267.5C366.33 264.83 364.67 262.17 363 259.5C364.17 258.33 365.33 257.17 366.5 256C368.67 258.5 370.83 261 373 263.5C372.25 264.43 370.05 265.96 370.22 267.34C370.38 268.59 371.99 268.88 371.78 270.34C371.4 273.01 362.77 278.86 360.5 280C358.49 276.16 357.13 277.37 354.5 280C349.33 273.83 344.17 267.67 339 261.5C340 260.5 341 259.5 342 258.5C341.33 257.17 340.67 255.83 340 254.5C343.5 251.33 347 248.17 350.5 245ZM322.5 269C324 270.17 325.5 271.33 327 272.5C324.4 275.1 323.14 276.52 326 279.5C325 280.5 324 281.5 323 282.5C325.14 285.91 324.8 286.7 322 289.5C324.9 292.4 325.76 291.74 328.5 289C329.5 290 330.5 291 331.5 292C332.83 291.33 334.17 290.67 335.5 290C336.5 291 337.5 292 338.5 293C339.5 292 340.5 291 341.5 290C342.67 291.17 343.83 292.33 345 293.5C343.83 295 342.67 296.5 341.5 298C338.7 295.2 337.91 294.86 334.5 297C333.5 296 332.5 295 331.5 294C330.17 295 328.83 296 327.5 297C325.79 294.89 325.7 294.17 323 294.5C322.67 295.27 322.08 295.35 322.22 296.34C322.34 297.19 329.9 305.4 331 306.5C329.83 307.67 328.67 308.83 327.5 310C322.31 307.41 312.99 293.49 308 288.5C309 287.5 310 286.5 311 285.5C310.33 284.17 309.67 282.83 309 281.5C310.17 280.33 311.33 279.17 312.5 278C313.67 279.5 314.83 281 316 282.5C315.4 282.99 313.49 284.01 313.25 284.69C312.16 287.78 317.51 290.57 319.5 291C321.2 288.74 319.86 287.43 318 285.5C321.38 282.76 320.84 282.18 319 278.5C320 277.5 321 276.5 322 275.5C321 274.5 320 273.5 319 272.5C320.17 271.33 321.33 270.17 322.5 269ZM296.5 292C297.5 293 298.5 294 299.5 295C300.83 294.33 302.17 293.67 303.5 293C304.67 294.17 305.83 295.33 307 296.5C305.5 297.67 304 298.83 302.5 300C301.97 299.35 301.01 297.52 300.28 297.22C298.64 296.54 291.68 303.13 290 304.5C291.5 306.67 293 308.83 294.5 311C299 310.03 302.26 305.12 306.5 303C308.34 306.51 309.9 305.5 312.5 303C314.67 305.5 316.83 308 319 310.5C318 311.5 317 312.5 316 313.5C316.67 314.83 317.33 316.17 318 317.5C314.5 320.67 311 323.83 307.5 327C306.5 326 305.5 325 304.5 324C303.17 324.67 301.83 325.33 300.5 326C299.33 324.83 298.17 323.67 297 322.5C298.17 321.33 299.33 320.17 300.5 319C301.83 320 303.17 321 304.5 322C307.67 319.5 310.83 317 314 314.5C312.74 311.28 310.93 309.43 308.5 307C305.17 310 301.83 313 298.5 316C295.25 313.37 294.85 312.65 291.5 316C289.33 313.5 287.17 311 285 308.5C286 307.5 287 306.5 288 305.5C287.33 303.83 286.67 302.17 286 300.5C289.5 297.67 293 294.83 296.5 292ZM276.5 309C280.17 310.83 281.04 313.38 277 315.5C282.17 321.33 287.33 327.17 292.5 333C293.5 332 294.5 331 295.5 330C296.67 331.17 297.83 332.33 299 333.5C295.17 337 291.33 340.5 287.5 344C286.67 342.5 285.83 341 285 339.5C286 338.5 287 337.5 288 336.5C283.17 331 278.33 325.5 273.5 320C272.17 320.67 270.83 321.33 269.5 322C268.33 320.83 267.17 319.67 266 318.5C269.5 315.33 273 312.17 276.5 309ZM260.5 329C261.83 328 263.17 327 264.5 326C267.67 329.5 270.83 333 274 336.5C269.73 340.77 272.15 339.09 272.78 343.66C272.96 344.94 272.63 345.28 273 346.5C276.36 349.02 276.8 344.3 281 348.5C279.83 350 278.67 351.5 277.5 353C276.5 352 275.5 351 274.5 350C273.17 350.67 271.83 351.33 270.5 352C269.5 351 268.5 350 267.5 349C266 350.17 264.5 351.33 263 352.5C265 355.17 267 357.83 269 360.5C267.5 361.33 266 362.17 264.5 363C258.33 355.83 252.17 348.67 246 341.5C250.19 338.1 247.98 339.03 247 334.5C248.5 333 256.75 325.59 258.28 326.22C259.01 326.52 259.97 328.35 260.5 329ZM260.5 330C257.33 333.17 254.17 336.33 251 339.5C253.83 342.67 256.67 345.83 259.5 349C262.67 345.83 265.83 342.67 269 339.5C266.17 336.33 263.33 333.17 260.5 330ZM237.5 349C238.46 348.04 239.81 346 241.34 346.22C243.12 346.47 244.06 349.32 245 350.5C248.62 355.06 252.87 359.37 257 363.5C254.39 368.47 253.53 365.2 256 371.5C254.5 373 246.25 380.41 244.72 379.78C243.99 379.48 243.03 377.65 242.5 377C241.17 378 239.83 379 238.5 380C233.33 374.17 228.17 368.33 223 362.5C225.61 357.53 226.47 360.8 224 354.5C225.45 353.05 232.96 346.05 234.5 346.06C236.3 346.08 236.8 347.66 237.5 349ZM237.5 350C234.33 353.17 231.17 356.33 228 359.5C232.83 365 237.67 370.5 242.5 376C245.67 372.83 248.83 369.67 252 366.5C247.17 361 242.33 355.5 237.5 350ZM215.5 362C222.67 370.5 229.83 379 237 387.5C235.83 388.67 234.67 389.83 233.5 391C232.79 390.43 231.27 388.4 230.34 388.22C227.09 387.58 226.9 393.48 223.5 387C215.29 395.21 216.1 378.62 208.5 381C208.5 385.92 218.23 394.73 222 398.5C221.17 400 220.33 401.5 219.5 403C216.06 401.28 214.34 398.44 212 395.5C210.4 393.49 208.05 392.05 206.53 389.97C203.67 386.04 200.45 381.95 197 378.5C198.17 377.33 199.33 376.17 200.5 375C204.65 377.17 203.18 379.32 207.5 375C208.5 376 209.5 377 210.5 378C211.83 377.33 213.17 376.67 214.5 376C217.5 379.33 220.5 382.67 223.5 386C224.12 385.38 225.53 384.43 225.63 383.5C225.83 381.52 222.7 379.2 221.5 378C217.68 374.18 214.73 369.39 211 365.5C212.5 364.33 214 363.17 215.5 362ZM319 372.5C314.83 384 310.67 395.5 306.5 407C296.24 404.95 284.96 405.16 276.03 411.53C264.78 419.57 253.6 438.16 268.03 448.47C276.92 454.82 293.56 443.21 301.66 439.16C324.28 427.84 354.92 411.42 376.5 433C379.08 435.58 381.55 437.94 383.53 440.97C386.22 445.07 388.61 448.81 389.81 453.69C398.01 486.91 369.43 516.99 343.66 533.16C336.06 537.92 327.13 542.12 318.31 543.81C316.07 544.24 313.77 543.68 311.53 544.03C302.81 545.4 295.53 544.34 287 542.5C290.67 531.17 294.33 519.83 298 508.5C302.97 507.51 307.73 509.6 312.66 509.78C314.36 509.84 318.63 509.26 320.47 508.97C338.16 506.2 368.61 481.32 352 462.5C342.78 452.05 323.97 463.03 314.34 467.84C310.21 469.91 306.24 472.4 302.34 474.84C283.91 486.41 259.52 491.32 241.5 477C222.08 461.57 223.83 437.38 233.84 417.34C237.97 409.09 244 402.5 250.5 396C269.91 376.59 291.04 366.48 319 372.5ZM766.5 502C769.74 506 771.37 511.55 773.19 516.31C776.52 525.04 781.1 533.31 784.5 542C792.24 561.77 802.63 580.49 810.19 600.31C814.03 610.38 820.88 619.92 823 630.5C816.5 637.33 810 644.17 803.5 651C779.08 641.45 754.18 633.15 729.69 623.81C723.02 621.27 716.48 616.66 710 614.5C712.7 619.9 716.61 624.91 718.81 630.69C725.36 647.86 733.26 664.51 739.81 681.69C742.98 690 746.04 698.58 750 706.5C743.5 713.33 737 720.17 730.5 727C722.32 726.45 710.33 719.24 702.31 716.19C678.84 707.24 655.8 697.14 632.31 688.19C625.61 685.63 619.03 682.75 612.31 680.19C608.24 678.63 602.89 677.39 600 674.5C608.17 666 616.33 657.5 624.5 649C636.91 653.86 648.59 660.64 661 665.5C665.15 667.12 668.85 669.88 673 671.5C685.58 676.42 700.03 682.81 711.5 690C711.62 689.08 711.97 688.7 711.81 687.69C711.49 685.53 709.13 683.29 708.16 681.34C705.69 676.42 703.14 671.44 701.19 666.31C692.47 643.46 681.92 621.28 673 598.5C679.33 591.83 685.67 585.17 692 578.5C697.29 577.78 712.79 585.56 718.69 587.81C732.68 593.15 746.68 598.47 760.69 603.81C766.19 605.91 772.01 607.6 777.31 610.19C780.76 611.87 784.1 614.3 787.5 616C786.26 612.28 782.41 607.93 780.16 604.34C771.75 590.94 767.25 575.06 758.84 561.66C754.24 554.31 743.58 535.42 742 527.5C750.17 519 758.33 510.5 766.5 502ZM598.5 676C604 681.5 609.5 687 615 692.5C601 707.17 587 721.83 573 736.5C577.83 741.33 588.53 754.71 594.5 756C607.83 742 621.17 728 634.5 714C639.72 715.12 646.95 724.45 651 728.5C649.85 733.82 642.88 738.62 639 742.5C629.1 752.4 619.9 762.6 610 772.5C617.5 779.67 625 786.83 632.5 794C646.83 779.33 661.17 764.67 675.5 750C681 755.17 686.5 760.33 692 765.5C689.59 770.31 684.36 773.27 681 777.5C677.61 781.76 673.9 785.6 670 789.5C655.61 803.89 641.91 818.59 627.5 833C622.58 830.54 618.44 824.94 614.5 821C612.9 819.4 611.23 818.37 609.5 817C604.09 812.7 599.39 806.89 594.5 802C574.66 782.16 553.85 763.35 534 743.5C536.91 737.67 543.62 734.24 547.47 728.97C553.6 720.56 562.1 713.4 569.5 706C579.33 696.17 588.61 685.89 598.5 676ZM517.5 759C548.67 789.17 579.83 819.33 611 849.5C604.17 857 597.33 864.5 590.5 872C586.51 871.14 583.89 867.39 581 864.5C574.93 858.43 568.54 853.04 562.5 847C540.62 825.12 517.86 804.36 496 782.5C503.17 774.67 510.33 766.83 517.5 759ZM490.5 788C492.6 790.7 492.98 794.14 494.19 797.31C496.59 803.62 498.79 810.01 501.19 816.31C509.79 838.88 517.59 861.75 526.19 884.31C529.61 893.28 533.15 902.21 536.19 911.31C537.27 914.56 540.36 918.99 539.97 922.47C539.66 925.22 536.38 928.12 534.5 930C529.5 935 524.5 940 519.5 945C511.08 944.44 494.12 937.12 485.31 934.19C463.03 926.76 440.63 919.63 418.31 912.19C410.05 909.43 401.62 906.96 393.31 904.19C389.48 902.91 384.66 902.16 382 899.5C390.17 891 398.33 882.5 406.5 874C411.41 874.33 416.1 877.06 420.69 878.81C426.99 881.21 433.38 883.41 439.69 885.81C453.97 891.26 468.39 896.36 482.69 901.81C490.05 904.62 497.75 906.77 504.5 911C506.32 908.57 504.13 906.23 502.84 903.66C499.79 897.56 496.98 891.33 494.5 885C487.78 867.84 480.38 850.91 473.81 833.69C471.2 826.83 466.49 819.89 466 812.5C474.17 804.33 482.33 796.17 490.5 788Z"/>`
};

// ===================== CONFIG ANWENDEN & LINKS BAUEN =====================
const DISCORD_ID = PROFILE_CONFIG.discordId;

document.getElementById('descriptionText').textContent = PROFILE_CONFIG.description;

const linksContainer = document.getElementById('linksContainer');

// Layout-Klasse setzen (grid oder column)
linksContainer.classList.add(`layout-${PROFILE_CONFIG.layout || 'grid'}`);

// Funktion zum Erstellen eines normalen Link-Buttons
function createLinkButton(link) {
  const a = document.createElement('a');
  a.href = link.url.replace(/^http:\/\//i, "https://");
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  a.className = "glass-link-button";

  // Eigene Button-Farbe anwenden, falls vorhanden
  if (link.color) {
    a.style.setProperty('--btn-color', link.color);
  }

  const iconWrap = document.createElement('span');
  iconWrap.className = "btn-icon";
  const iconKey = (link.icon || "").trim();

  if (SVG_ICONS[iconKey]) {
    iconWrap.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${SVG_ICONS[iconKey]}</svg>`;
  } else if (iconKey.startsWith("/") || iconKey.startsWith("http")) {
    const img = document.createElement("img");
    img.src = iconKey;
    img.alt = "";
    img.loading = "lazy";
    img.style.cssText = "width:100%;height:100%;object-fit:contain;";
    img.onerror = () => {
      iconWrap.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${SVG_ICONS.link}</svg>`;
    };
    iconWrap.appendChild(img);
  } else {
    iconWrap.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${SVG_ICONS.link}</svg>`;
  }

  const label = document.createElement('span');
  label.className = "btn-label";
  label.innerHTML = link.subName
    ? `${link.name} <span class="btn-dot">•</span> ${link.subName}`
    : link.name;

  const arrow = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  arrow.setAttribute("class", "btn-arrow");
  arrow.setAttribute("viewBox", "0 0 24 24");
  arrow.setAttribute("aria-hidden", "true");
  arrow.innerHTML = '<path d="M9 18l6-6-6-6"/>';

  a.appendChild(iconWrap);
  a.appendChild(label);
  a.appendChild(arrow);
  return a;
}

// Funktion zum Erstellen eines Ordners
function createFolder(folder) {
  const wrapper = document.createElement('div');
  wrapper.className = 'folder-wrapper';

  const header = document.createElement('button');
  header.className = "glass-link-button folder-header";
  if (folder.color) header.style.setProperty('--btn-color', folder.color);

  const iconWrap = document.createElement('span');
  iconWrap.className = "btn-icon";
  const iconKey = (folder.icon || "folder").trim();
  if (SVG_ICONS[iconKey]) {
    iconWrap.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${SVG_ICONS[iconKey]}</svg>`;
  } else {
    iconWrap.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${SVG_ICONS.folder}</svg>`;
  }

  const label = document.createElement('span');
  label.className = "btn-label";
  label.textContent = folder.name;

  const arrow = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  arrow.setAttribute("class", "btn-arrow folder-arrow");
  arrow.setAttribute("viewBox", "0 0 24 24");
  arrow.setAttribute("aria-hidden", "true");
  arrow.innerHTML = '<path d="M9 18l6-6-6-6"/>';

  header.appendChild(iconWrap);
  header.appendChild(label);
  header.appendChild(arrow);

  const content = document.createElement('div');
  content.className = "folder-content";
  
  const inner = document.createElement('div');
  inner.className = "folder-inner";

  folder.links.forEach(subLink => {
    inner.appendChild(createLinkButton(subLink));
  });

  content.appendChild(inner);
  wrapper.appendChild(header);
  wrapper.appendChild(content);

  // Klick-Event zum Öffnen/Schließen
  header.addEventListener('click', () => {
    wrapper.classList.toggle('open');
  });

  return wrapper;
}

// Schleife durch alle Config-Links
PROFILE_CONFIG.links.forEach(link => {
  if (link.folder && link.links && link.links.length > 0) {
    linksContainer.appendChild(createFolder(link));
  } else {
    linksContainer.appendChild(createLinkButton(link));
  }
});

// ===================== AVATAR =====================
let discordAvatarUrl = "https://cdn.discordapp.com/embed/avatars/0.png";
let useCustomAvatar = false;
let primaryImgFailed = false;

const profileImg = document.getElementById('profileImg');

if (PROFILE_CONFIG.customAvatarUrl && PROFILE_CONFIG.customAvatarUrl.trim() !== "") {
  profileImg.src = PROFILE_CONFIG.customAvatarUrl;
  useCustomAvatar = true;
} else {
  profileImg.src = discordAvatarUrl;
}

profileImg.onerror = function () {
  if (useCustomAvatar) {
    console.warn("Eigenes Profilbild konnte nicht geladen werden. Nutze Discord-Avatar.");
    useCustomAvatar = false;
  }
  primaryImgFailed = true;
  if (discordAvatarUrl && this.src !== discordAvatarUrl) this.src = discordAvatarUrl;
};

// ===================== SKIN VIEWER (iframe + postMessage) =====================
const SKIN_API_BASE = "https://viewnrc.j4nn1k.workers.dev/skinview";

const skinCfg = Object.assign({
  player:     "_j4nn1k",
  rotation:   -30.25217158290741,
  tilt:       10.13003412401277,
  headfollow: true,
  layer3d:    true,
  nametag:    false,
  nameicon:   false,
  speed:      1,
  mode:       null
}, (typeof PROFILE_CONFIG !== "undefined" && PROFILE_CONFIG.skinViewer) || {});

function buildSkinUrl(emote) {
  const p = new URLSearchParams({
    player:      skinCfg.player,
    embed:       "1",
    bg:          "transparent",
    transparent: "1",
    rotation:    skinCfg.rotation,
    tilt:        skinCfg.tilt,
    lock:        "1",
    layer3d:     skinCfg.layer3d ? "1" : "0",
    headfollow:  skinCfg.headfollow ? "1" : "0",
    nametag:     skinCfg.nametag ? "1" : "0",
    nameicon:    skinCfg.nameicon ? "1" : "0",
    speed:       String(skinCfg.speed)
  });
  if (skinCfg.mode) p.set("mode", skinCfg.mode);
  if (emote) p.set("emote", emote);
  return SKIN_API_BASE + "?" + p.toString();
}

const glassFrame  = document.getElementById("glassFrame");
const skinIdle    = document.getElementById("skinIdle");
const skinEmote   = document.getElementById("skinEmote");

let skinFrame  = null;
let skinReady  = false;
let skinOrigin = "";
let usingIframe = false;

if (glassFrame) {
  glassFrame.addEventListener('mousemove', (e) => {
    const rect = glassFrame.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    glassFrame.style.setProperty('--mouse-x', `${x}%`);
    glassFrame.style.setProperty('--mouse-y', `${y}%`);
  });
}

function createSkinIframe() {
  if (!glassFrame) return;
  const skinContainer = document.querySelector('.skinview-container');
  if (!skinContainer) return;

  if (skinIdle)  skinIdle.style.display  = "none";
  if (skinEmote) skinEmote.style.display = "none";

  const oldFrame = document.getElementById("skinViewFrame");
  if (oldFrame) oldFrame.remove();

  skinFrame = document.createElement("iframe");
  skinFrame.id = "skinViewFrame";
  skinFrame.title = "Minecraft ViewFrame";
  skinFrame.loading = "lazy";
  skinFrame.allow = "autoplay";
  skinFrame.style.cssText = "border:0;background:transparent;width:100%;height:100%;display:block;pointer-events:none;position:absolute;inset:0;";
  skinFrame.src = buildSkinUrl();

  try { skinOrigin = new URL(skinFrame.src, document.baseURI).origin; } catch (_) {}

  skinContainer.appendChild(skinFrame); 
  usingIframe = true;

  window.addEventListener("message", (e) => {
    if (skinOrigin && e.origin !== skinOrigin) return;
    const d = e.data || {};
    if (d.type === "viewframe:ready") {
      skinReady = true;
      updateBaseSkin();
    }
  });

  window.addEventListener("pointermove", (e) => {
    if (!skinReady || !skinFrame || !skinFrame.contentWindow || !skinOrigin) return;
    const b = skinFrame.getBoundingClientRect();
    if (!b.width || !b.height) return;
    skinFrame.contentWindow.postMessage({
      type: "viewframe:pointer",
      x: ((e.clientX - b.left) / b.width) * 2 - 1,
      y: 1 - ((e.clientY - b.top) / b.height) * 2
    }, skinOrigin);
  }, { passive: true });

  setTimeout(() => {
    if (!skinReady) {
      console.warn("ViewFrame nicht ready – Fallback auf statisches Render-Bild.");
      if (skinFrame) { skinFrame.remove(); skinFrame = null; }
      usingIframe = false;
      skinOrigin = "";
      if (skinIdle) {
        skinIdle.style.display = "";
        skinIdle.src = `${SKIN_API_BASE}render/${skinCfg.player}?type=full&format=webp&cosmetics=true`;
      }
    }
  }, 6000);
}

function postViewFrame(cmd) {
  if (!usingIframe || !skinFrame || !skinFrame.contentWindow || !skinOrigin) return false;
  skinFrame.contentWindow.postMessage({ type: "viewframe:command", ...cmd }, skinOrigin);
  return true;
}

createSkinIframe();

// ===================== EMOTE / IDLE LOGIK =====================
let isMusicPlayingState = null;
let emoteTimeout = null;
let idleTimer = null;
let currentEmoteName = "";

const STATUS_MAP = {
  online:  { color: "#3ba55d", label: "Online" },
  idle:    { color: "#faa81a", label: "Abwesend" },
  dnd:     { color: "#ed4245", label: "Bitte nicht stören" },
  offline: { color: "#747f8d", label: "Offline" }
};

function triggerEmote(emoteName, duration = 4000) {
  const safeEmote = emoteName ? emoteName.toLowerCase().replace(/\s+/g, "") : "launcheridle";
  if (currentEmoteName === safeEmote && emoteTimeout) {
    if (duration !== 9999999) {
      clearTimeout(emoteTimeout);
      emoteTimeout = setTimeout(updateBaseSkin, duration);
    }
    return;
  }
  if (usingIframe && skinReady) {
    postViewFrame({ emote: safeEmote, loop: duration === 9999999, speed: skinCfg.speed, headFollow: skinCfg.headfollow });
  } else if (skinIdle) {
    skinIdle.src = `${SKIN_API_BASE}render/${skinCfg.player}?emote=${encodeURIComponent(safeEmote)}&format=webp&cosmetics=true`;
  }
  currentEmoteName = safeEmote;
  if (emoteTimeout) clearTimeout(emoteTimeout);
  if (duration !== 9999999) {
    emoteTimeout = setTimeout(updateBaseSkin, duration);
  }
}

function resetEmote() {
  currentEmoteName = "launcheridle";
  if (usingIframe && skinReady) {
    postViewFrame({ emote: "launcheridle", loop: true, speed: skinCfg.speed, headFollow: skinCfg.headfollow });
  } else if (skinIdle) {
    skinIdle.src = `${SKIN_API_BASE}render/${skinCfg.player}?type=full&format=webp&cosmetics=true`;
  }
}

function startIdleTimer() {
  if (idleTimer) clearTimeout(idleTimer);
  const delay = Math.random() * 10000 + 15000;
  idleTimer = setTimeout(() => {
    if (!isMusicPlayingState) {
      const idle = PROFILE_CONFIG.emotes.idleVibes[Math.floor(Math.random() * PROFILE_CONFIG.emotes.idleVibes.length)];
      triggerEmote(idle, 4000);
    }
    startIdleTimer();
  }, delay);
}

function updateBaseSkin() {
  if (isMusicPlayingState) {
    if (idleTimer) clearTimeout(idleTimer);
    const vibe = PROFILE_CONFIG.emotes.musicVibes[Math.floor(Math.random() * PROFILE_CONFIG.emotes.musicVibes.length)];
    triggerEmote(vibe, 9999999);
    return;
  }
  const hour = new Date().getHours();
  const isNight = (hour >= PROFILE_CONFIG.nightTime.start || hour < PROFILE_CONFIG.nightTime.end);
  if (isNight) {
    if (idleTimer) clearTimeout(idleTimer);
    triggerEmote(PROFILE_CONFIG.emotes.sleep, 9999999);
  } else {
    resetEmote();
    startIdleTimer();
  }
}

document.getElementById("avatarStatusDot").addEventListener("click", () => {
  const currentStatus = document.getElementById("avatarStatusDot").title;
  let emote = PROFILE_CONFIG.emotes.status.offline;
  if (currentStatus === "Online")                  emote = PROFILE_CONFIG.emotes.status.online;
  else if (currentStatus === "Abwesend")           emote = PROFILE_CONFIG.emotes.status.idle;
  else if (currentStatus === "Bitte nicht stören") emote = PROFILE_CONFIG.emotes.status.dnd;
  triggerEmote(emote, 4000);
});

// ===================== LYRICS LOGIK =====================
const lyricsWrapper = document.getElementById('lyricsWrapper');
const lyricsText    = document.getElementById('lyricsText');
const lyricsTitle   = document.getElementById('lyricsTitle');

let currentLyricsKey = "";
let syncedLines = [];
let activeLineIndex = -1;
let spotifyStartMs = null;
let lyricsRaf = null;

function getMusicInfo(data) {
  const activities = data.activities || [];
  if (data.listening_to_spotify && data.spotify) {
    return {
      source: "Spotify",
      title: data.spotify.song,
      artist: data.spotify.artist,
      album: data.spotify.album || "",
      duration: data.spotify.timestamps?.end && data.spotify.timestamps?.start ? Math.round((data.spotify.timestamps.end - data.spotify.timestamps.start) / 1000) : null,
      timestamps: data.spotify.timestamps || null
    };
  }
  const ytMusic = activities.find(a => a.name && a.name.toLowerCase().includes("youtube music"));
  if (ytMusic) {
    let title = ytMusic.details || "";
    let artist = ytMusic.state || "";
    if (!artist && title.includes(" – ")) {
      const parts = title.split(" – ");
      title = parts[0].trim();
      artist = parts[1].trim();
    }
    if (title) return { source: "YouTube Music", title, artist, album: "", duration: null, timestamps: ytMusic.timestamps || null };
  }
  const genericMusic = activities.find(a => a.type === 2 && a.name && !a.name.toLowerCase().includes("youtube music"));
  if (genericMusic) {
    return { source: genericMusic.name, title: genericMusic.details || "", artist: genericMusic.state || "", album: "", duration: null, timestamps: genericMusic.timestamps || null };
  }
  return null;
}

function parseLrcTime(timeStr) {
  const match = timeStr.match(/(\d{1,2}):(\d{2})\.(\d{2,3})/);
  if (!match) return null;
  const minutes = parseInt(match[1], 10);
  const seconds = parseInt(match[2], 10);
  const fraction = match[3];
  const ms = fraction.length === 3 ? parseInt(fraction, 10) : parseInt(fraction, 10) * 10;
  return minutes * 60 + seconds + ms / 1000;
}

function parseSyncedLyrics(lrcText) {
  if (!lrcText) return [];
  const lines = lrcText.split("\n");
  const result = [];
  for (const line of lines) {
    const timeMatches = [...line.matchAll(/\[(\d{1,2}:\d{2}\.\d{2,3})\]/g)];
    if (timeMatches.length === 0) continue;
    const lastMatch = timeMatches[timeMatches.length - 1];
    const text = line.slice(lastMatch.index + lastMatch[0].length).trim();
    if (!text) continue;
    for (const m of timeMatches) {
      const time = parseLrcTime(m[1]);
      if (time !== null) result.push({ time, text });
    }
  }
  result.sort((a, b) => a.time - b.time);
  return result;
}

function startLyricsSync() {
  if (lyricsRaf) cancelAnimationFrame(lyricsRaf);
  const tick = () => { updateLyricsPlayback(); lyricsRaf = requestAnimationFrame(tick); };
  tick();
}

function updateLyricsPlayback() {
  if (!syncedLines.length || !spotifyStartMs) return;
  const elapsed = (Date.now() - spotifyStartMs) / 1000;
  let idx = -1;
  for (let i = 0; i < syncedLines.length; i++) {
    if (syncedLines[i].time <= elapsed) idx = i;
    else break;
  }
  if (idx === -1) return;

  const lines = document.querySelectorAll(".lyric-line");
  if (idx !== activeLineIndex) {
    const prev = lines[activeLineIndex];
    if (prev) { prev.classList.remove("active"); prev.style.removeProperty("--read-p"); }
    const cur = lines[idx];
    if (cur) { cur.classList.add("active"); cur.style.setProperty("--read-p", "0"); }
    activeLineIndex = idx;
    const inner = document.getElementById("lyricsLines");
    if (inner && lines.length > 0) {
      let offset = 0;
      for (let i = 0; i < idx - 1; i++) { if (lines[i]) offset += lines[i].offsetHeight; }
      inner.style.transform = `translateY(-${offset}px)`;
    }
  }
  const cur = lines[idx];
  if (cur) {
    const cl = syncedLines[idx];
    const next = syncedLines[idx + 1];
    const end = next ? next.time : cl.time + 4;
    const dur = Math.max(0.4, end - cl.time);
    const p = Math.min(1, Math.max(0, (elapsed - cl.time) / dur));
    cur.style.setProperty("--read-p", p.toFixed(3));
  }
}

function hideLyrics() {
  lyricsWrapper.classList.remove('active');
  if (lyricsRaf) { cancelAnimationFrame(lyricsRaf); lyricsRaf = null; }
  currentLyricsKey = "";
  activeLineIndex = -1;
  syncedLines = [];
  spotifyStartMs = null;
  lyricsText.classList.remove("synced");
  lyricsText.innerHTML = "";
}

async function fetchLyrics(musicInfo) {
  if (!musicInfo || !musicInfo.title) { hideLyrics(); return; }
  const key = `${musicInfo.title}|${musicInfo.artist}|${musicInfo.duration || ""}`;
  if (key === currentLyricsKey) return;
  currentLyricsKey = key;

  lyricsTitle.textContent = "Lyrics werden geladen…";
  lyricsText.innerHTML = "";
  lyricsText.classList.remove("synced");
  lyricsWrapper.classList.add("active");

  if (lyricsRaf) { cancelAnimationFrame(lyricsRaf); lyricsRaf = null; }

  const params = new URLSearchParams({ track_name: musicInfo.title, artist_name: musicInfo.artist || "" });
  if (musicInfo.album) params.set("album_name", musicInfo.album);
  if (musicInfo.duration) params.set("duration", musicInfo.duration);

  try {
    const res = await fetch(`https://lrclib.net/api/get?${params.toString()}`, {
      headers: { "Lrclib-Client": "J4NN1K-Profile/1.0 (https://github.com/J4NN1KK)" }
    });
    if (!res.ok) { hideLyrics(); return; }
    const data = await res.json();
    if (data.instrumental) { lyricsTitle.textContent = "Instrumental"; lyricsText.textContent = "🎵 Instrumental – keine Lyrics vorhanden"; return; }

    const synced = data.syncedLyrics || "";
    const plain = data.plainLyrics || "";
    lyricsTitle.textContent = `${data.trackName} – ${data.artistName}`;

    if (synced.trim()) {
      syncedLines = parseSyncedLyrics(synced);
      spotifyStartMs = musicInfo.timestamps?.start || null;
      if (syncedLines.length === 0) { lyricsText.textContent = plain || ""; return; }
      lyricsText.innerHTML = "";
      lyricsText.classList.add("synced");
      const inner = document.createElement("div");
      inner.className = "lyrics-lines";
      inner.id = "lyricsLines";
      syncedLines.forEach((line, idx) => {
        const span = document.createElement("span");
        span.className = "lyric-line";
        span.dataset.index = idx;
        span.textContent = line.text;
        inner.appendChild(span);
      });
      lyricsText.appendChild(inner);
      activeLineIndex = -1;
      startLyricsSync();
    } else if (plain.trim()) {
      lyricsText.textContent = plain;
      syncedLines = [];
      spotifyStartMs = null;
    } else {
      hideLyrics();
    }
  } catch (e) { console.error(e); hideLyrics(); }
}

// ===================== RPC LOGIK =====================
function resolveAssetUrl(asset, appId) {
  if (!asset) return "";
  let url = "";
  if (asset.startsWith("mp:external/")) {
    let path = asset.replace("mp:external/", "");
    path = path.replace(/^https?:\/\//i, "");
    url = "https://media.discordapp.net/external/" + path;
  } else if (asset.startsWith("spotify:")) {
    url = "https://i.scdn.co/image/" + asset.replace("spotify:", "");
  } else if (appId) {
    url = `https://cdn.discordapp.com/app-assets/${appId}/${asset}.png`;
  }
  return url.replace(/^http:\/\//i, "https://");
}

function updateLanyardUI(data) {
  if (!data) return;
  const user = data.discord_user;
  if (user) {
    if (user.avatar) {
      const ext = user.avatar.startsWith("a_") ? "gif" : "png";
      discordAvatarUrl = `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.${ext}?size=512`;
    } else {
      const defaultIndex = Number((BigInt(user.id) >> 22n) % 6n);
      discordAvatarUrl = `https://cdn.discordapp.com/embed/avatars/${defaultIndex}.png`;
    }
    if (!useCustomAvatar) profileImg.src = discordAvatarUrl;
  }

  const statusKey = data.discord_status || "offline";
  const statusInfo = STATUS_MAP[statusKey] || STATUS_MAP.offline;
  document.documentElement.style.setProperty("--status-color", statusInfo.color);
  document.getElementById("avatarStatusDot").title = statusInfo.label;

  const activities = data.activities || [];
  const rpcActivity = activities.find(a => a.type !== 4);
  const rpcCard = document.getElementById("rpcCard");

  if (!rpcActivity) {
    rpcCard.classList.remove("active");
  } else {
    const rpcBadge    = document.getElementById("rpcBadge");
    const rpcTitle    = document.getElementById("rpcTitle");
    const rpcSubtitle = document.getElementById("rpcSubtitle");
    const rpcLargeImg = document.getElementById("rpcLargeImg");
    const rpcSmallImg = document.getElementById("rpcSmallImg");

    if (rpcActivity.id === "spotify:1" && data.spotify) {
      rpcBadge.textContent = "RPC • Spotify";
      rpcTitle.textContent = data.spotify.song;
      rpcSubtitle.textContent = `von ${data.spotify.artist}`;
      const albumArt = (data.spotify.album_art_url || "").replace(/^http:\/\//i, "https://");
      rpcLargeImg.src = albumArt;
      rpcLargeImg.style.display = albumArt ? "block" : "none";
      rpcSmallImg.style.display = "none";
    } else {
      const typeLabels = { 0: "RPC • Spielt", 1: "RPC • Streamt", 2: "RPC • Hört", 3: "RPC • Schaut", 5: "RPC • Aktiv" };
      rpcBadge.textContent = typeLabels[rpcActivity.type] || "RPC";
      rpcTitle.textContent = rpcActivity.name || "";
      const subParts = [rpcActivity.details, rpcActivity.state].filter(Boolean);
      rpcSubtitle.textContent = subParts.join(" • ");

      const largeUrl = resolveAssetUrl(rpcActivity.assets?.large_image, rpcActivity.application_id);
      const smallUrl = resolveAssetUrl(rpcActivity.assets?.small_image, rpcActivity.application_id);

      if (largeUrl) { rpcLargeImg.src = largeUrl; rpcLargeImg.style.display = "block"; }
      else if (discordAvatarUrl) { rpcLargeImg.src = discordAvatarUrl; rpcLargeImg.style.display = "block"; }
      else { rpcLargeImg.style.display = "none"; }

      if (smallUrl) { rpcSmallImg.src = smallUrl; rpcSmallImg.style.display = "block"; }
      else { rpcSmallImg.style.display = "none"; }
    }
    rpcCard.classList.add("active");
  }

  const musicInfo = getMusicInfo(data);
  const isMusicPlaying = !!musicInfo;
  if (isMusicPlaying !== isMusicPlayingState) {
    isMusicPlayingState = isMusicPlaying;
    updateBaseSkin();
  }
  if (musicInfo) fetchLyrics(musicInfo);
  else hideLyrics();
}

fetch(`https://api.lanyard.rest/v1/users/${DISCORD_ID}`)
  .then(res => res.json())
  .then(json => { if (json.success) updateLanyardUI(json.data); })
  .catch(() => {});

function connectLanyardWS() {
  const ws = new WebSocket("wss://api.lanyard.rest/socket");
  let heartbeatInterval;
  ws.onmessage = (event) => {
    const msg = JSON.parse(event.data);
    if (msg.op === 1) {
      ws.send(JSON.stringify({ op: 2, d: { subscribe_to_id: DISCORD_ID } }));
      heartbeatInterval = setInterval(() => {
        if (ws.readyState === WebSocket.OPEN) ws.send(JSON.stringify({ op: 3 }));
      }, msg.d.heartbeat_interval);
    }
    if (msg.op === 0 && (msg.t === "INIT_STATE" || msg.t === "PRESENCE_UPDATE")) {
      updateLanyardUI(msg.d);
    }
  };
  ws.onclose = () => {
    clearInterval(heartbeatInterval);
    setTimeout(connectLanyardWS, 5000);
  };
}

connectLanyardWS();

