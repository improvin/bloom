import { useEffect, useRef, useState } from 'react';
import { cn } from '../lib/utils';

// The Agent's mark (two sparkles in circles) with its intro: Improvin's oO
// pops in and settles as the mark (oo-becomes-agent, 3 s at 60 fps). The
// frames are the Lottie file's shapes as SVG paths (1000×1000), loaded the
// first time the intro plays. Still, it shows the intro's last frame, so
// the intro ends where the mark already is. In the colour of its text.

/** The mark: the small and the big sparkle. The small sparkle is larger
 * than in the intro's last frame (about 63% of its circle's height), with
 * room to the circle's edge. */
const MARK = [
  'M403 415C403 473 357 520 299 520C241 520 195 473 195 415C195 358 241 311 299 311C357 311 403 358 403 415ZM355 412C332 398 314 378 303 353C303 353 303 352 301 352C300 350 300 350 298 350C297 350 297 350 295 352C295 352 294 353 294 353C283 378 264 398 241 412C240 412 240 412 240 413C238 413 238 415 238 416C238 416 238 418 240 418C240 419 240 419 241 421C264 433 283 453 294 478C294 479 295 479 295 479C297 481 297 481 298 481C300 481 300 481 301 479C303 479 303 479 303 478C314 453 332 433 355 419C360 418 360 413 355 412Z',
  'M805 500C805 604 721 689 616 689C512 689 427 604 427 500C427 396 512 311 616 311C721 311 805 396 805 500ZM600 366C605 355 620 355 626 364C626 365 626 365 626 366C631 377 636 388 641 399C654 428 676 452 703 468C704 469 706 470 707 471C716 476 725 480 733 485C735 486 737 488 738 490C740 492 740 494 741 497C741 499 740 501 739 504C738 506 737 508 735 509C734 509 734 510 733 510C725 515 716 520 707 525C680 540 657 563 643 592C643 593 642 595 641 596C636 607 631 618 626 629C622 640 607 640 601 631C601 630 601 630 600 629C595 618 591 607 586 596C573 568 551 543 524 527C523 526 521 525 520 525C511 520 502 515 494 510C491 509 490 507 488 505C487 503 486 501 486 498C486 496 487 494 488 492C489 489 490 488 492 486C492 486 493 486 494 485C502 480 511 476 520 471C547 455 570 432 583 404C584 402 585 400 586 399C591 388 595 377 600 366Z',
];

type Intro = { fps: number; frames: string[][] };
let intro: Promise<Intro> | undefined;
function loadIntro() {
  intro ??= import('../../assets/brand/agent-mark-intro.json').then(
    module => module.default as Intro,
  );
  return intro;
}

function reducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  );
}

/**
 * The mark, cropped to its last frame (610×378 of the 1000 square; the
 * intro's larger frames spill over). It plays the intro each time `play`
 * changes to a new number (a change while it plays is let pass), unless the user
 * asks for reduced motion.
 */
export function AnimatedAgentMark({
  play,
  className,
}: {
  play?: number;
  className?: string;
}) {
  const [paths, setPaths] = useState<string[]>(MARK);
  // The running intro's animation frame; null when still.
  const running = useRef<number | null>(null);
  const mounted = useRef(true);

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      if (running.current !== null) {
        cancelAnimationFrame(running.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!play || running.current !== null || reducedMotion()) {
      return;
    }
    running.current = 0;
    void loadIntro().then(({ fps, frames }) => {
      if (!mounted.current) {
        return;
      }
      // From the first animation frame's time (performance.now() can be
      // later than it).
      let start: number | undefined;
      const step = (now: number) => {
        if (!mounted.current) {
          return;
        }
        start ??= now;
        const shown = frames[Math.floor(((now - start) / 1000) * fps)];
        if (!shown) {
          setPaths(MARK);
          running.current = null;
          return;
        }
        setPaths(shown);
        running.current = requestAnimationFrame(step);
      };
      running.current = requestAnimationFrame(step);
    });
  }, [play]);

  return (
    <svg
      viewBox="195 311 610 378"
      fill="currentColor"
      aria-hidden
      overflow="visible"
      className={cn('block shrink-0 text-brand-primary', className)}
    >
      {paths.map((d, index) => (
        <path key={index} fillRule="evenodd" d={d} />
      ))}
    </svg>
  );
}
