import { useCallback, useEffect, useRef, useState } from 'react';
import lanternImg from '@/imports/ChatGPT_Image_Aug_22__2026__11_44_42_PM.png';

type Page = {
  image: string;
  title: string;
  text: string;
  caption: string;
  cover?: boolean;
  subtitle?: string;
};

const PAGES: Page[] = [
  {
    cover: true,
    image:
      'https://images.unsplash.com/photo-1518709268805-4e9042af2176?q=80&w=800&auto=format&fit=crop',
    title: 'The Storybook Reader',
    subtitle: 'Tales from the Quiet Hours',
    text: '',
    caption: 'the first page',
  },
  {
    image:
      'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=800&auto=format&fit=crop',
    title: 'The Whispering Wood',
    caption: 'where the trees lean in',
    text: 'Long before the roads were paved, a forest stood where the old maps simply wrote here be silence. Travelers said the trees leaned in when you passed, as if listening for a story worth keeping.',
  },
  {
    image:
      'https://images.unsplash.com/photo-1500534623283-312aade485b7?q=80&w=800&auto=format&fit=crop',
    title: 'A Door in the Hillside',
    caption: 'a keyhole shaped like the moon',
    text: 'Mira found the door on a Tuesday, half hidden beneath ivy the color of old coins. It had no handle, only a keyhole shaped like a crescent moon, and a draft that smelled faintly of rain and cedar.',
  },
  {
    image: lanternImg,
    title: 'The Lantern Keeper',
    caption: 'a lantern that burns blue',
    text: "Every evening, old Tomas walked the cliff path with a lantern that burned blue instead of gold. Sailors said his light warned of nothing you could see, only of things you shouldn't look for.",
  },
  {
    image:
      'https://images.unsplash.com/photo-1483728642387-6c3bdd6c93e5?q=80&w=800&auto=format&fit=crop',
    title: 'Letters to No One',
    caption: 'a bundle left beneath the floor',
    text: 'In the attic, beneath a floorboard that always creaked, lay a bundle of letters addressed to a name no one in the family recognized. Each one began the same way: if you are reading this, it means I was right.',
  },
  {
    image:
      'https://images.unsplash.com/photo-1476820865390-c52aeebb9891?q=80&w=800&auto=format&fit=crop',
    title: "The Clockmaker's Bargain",
    caption: 'a clock stopped on purpose',
    text: "He could fix any clock except his own, which had stopped the night his daughter left. Some said he kept it broken on purpose, so that somewhere, it was still that evening and she was still walking out the gate, not gone yet.",
  },
  {
    image:
      'https://images.unsplash.com/photo-1502790671504-542ad42d5189?q=80&w=800&auto=format&fit=crop',
    title: 'The Last Page',
    caption: 'closing, quietly',
    text: 'And so the story closes the way most true ones do, quietly, without fireworks, leaving just enough untold that you find yourself thinking of it again on ordinary afternoons for years to come.',
  },
];

const css = `
  .sb-wrap { background:radial-gradient(ellipse at center, #4a3420 0%, #241309 75%); padding:72px 24px 80px; display:flex; flex-direction:column; align-items:center; }
  .sb-kicker { font-family:"Playfair Display",serif; color:#D8A85B; font-size:14px; letter-spacing:0.28em; text-transform:uppercase; opacity:0.75; margin-bottom:18px; text-align:center; }

  .sb-book { position:relative; width:min(920px,92vw); aspect-ratio:920/560; perspective:2600px; filter:drop-shadow(0 40px 60px rgba(0,0,0,0.55)); }
  .sb-cover { position:absolute; inset:-16px; border-radius:10px;
    background:linear-gradient(155deg,#3D2418 0%,#2c1a10 60%,#241309 100%);
    box-shadow:inset 0 0 0 2px rgba(184,134,59,0.35), inset 0 0 40px rgba(0,0,0,0.5); }
  .sb-cover::before { content:""; position:absolute; inset:6px; border:1px solid rgba(184,134,59,0.3); border-radius:6px; }
  .sb-spine { position:absolute; top:-16px; bottom:-16px; left:50%; width:34px; transform:translateX(-50%); z-index:30; pointer-events:none;
    background:linear-gradient(90deg, rgba(0,0,0,0.55), rgba(0,0,0,0.15) 30%, rgba(0,0,0,0.15) 70%, rgba(0,0,0,0.55)); }
  .sb-spine::after { content:""; position:absolute; inset:0; opacity:0.6;
    background-image:repeating-linear-gradient(0deg, rgba(184,134,59,0.3) 0 2px, transparent 2px 14px); }

  .sb-page-left, .sb-page-right { position:absolute; top:6px; bottom:6px; width:calc(50% - 17px);
    background:linear-gradient(180deg, rgba(255,255,255,0.4), transparent 12%), #F3E9D2; overflow:hidden; }
  .sb-page-left { left:6px; border-radius:6px 3px 3px 6px; z-index:20; perspective:1400px;
    box-shadow: inset -14px 0 26px -18px rgba(0,0,0,0.55); }
  .sb-page-right { right:6px; border-radius:3px 6px 6px 3px; overflow:visible;
    box-shadow: inset 14px 0 26px -18px rgba(0,0,0,0.55); }

  .sb-edge { position:absolute; top:10px; bottom:10px; width:14px; pointer-events:none; opacity:0.9; }
  .sb-edge span { position:absolute; inset:0; border-radius:4px; background:#E4D3AD; box-shadow:0 0 0 1px rgba(0,0,0,0.06) inset; }
  .sb-edge.left { left:-8px; }
  .sb-edge.left span:nth-child(1){ transform:translateX(2px) scaleY(.97); opacity:.6; }
  .sb-edge.left span:nth-child(2){ transform:translateX(5px) scaleY(.93); opacity:.4; }
  .sb-edge.right { right:-8px; }
  .sb-edge.right span:nth-child(1){ transform:translateX(-2px) scaleY(.97); opacity:.6; }
  .sb-edge.right span:nth-child(2){ transform:translateX(-5px) scaleY(.93); opacity:.4; }

  .sb-illus-wrap { position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center; padding:8% 10% 12%; transform-style:preserve-3d; }
  .sb-illus-wrap.turning { animation:sbLeftTurn .82s ease; }
  @keyframes sbLeftTurn {
    0% { transform:rotateY(0deg) scale(1); }
    32% { transform:rotateY(-11deg) scale(.965); }
    64% { transform:rotateY(7deg) scale(.98); }
    100% { transform:rotateY(0deg) scale(1); }
  }

  /* --- upload frame (was sb-illus-circle) --- */
  .sb-upload-frame { position:relative; width:76%; max-width:260px; aspect-ratio:1/1; border-radius:50%; overflow:hidden; cursor:pointer;
    display:flex; align-items:center; justify-content:center; background:#E4D3AD;
    box-shadow: 0 0 0 2px #F3E9D2, 0 0 0 4px #B8863B, 0 0 0 6px rgba(184,134,59,0.32),
      inset 0 2px 10px rgba(43,33,24,0.2), inset 0 -6px 16px rgba(43,33,24,0.12), 0 14px 26px rgba(20,12,6,0.35);
    transition: box-shadow .25s ease, transform .25s ease; }
  .sb-upload-frame:hover { transform:translateY(-2px);
    box-shadow: 0 0 0 2px #F3E9D2, 0 0 0 4px #C9995A, 0 0 0 7px rgba(184,134,59,0.4),
      inset 0 2px 10px rgba(43,33,24,0.2), inset 0 -6px 16px rgba(43,33,24,0.12), 0 18px 30px rgba(20,12,6,0.4); }
  .sb-upload-frame.dragging { transform:scale(1.02);
    box-shadow: 0 0 0 2px #F3E9D2, 0 0 0 4px #D8A85B, 0 0 0 8px rgba(216,168,91,0.5),
      inset 0 2px 10px rgba(43,33,24,0.2), 0 18px 30px rgba(20,12,6,0.45); }
  .sb-upload-frame::before { content:""; position:absolute; inset:11px; border-radius:50%; border:1px solid rgba(43,33,24,0.18); pointer-events:none; z-index:2; }
  .sb-illus { position:absolute; inset:0; transition:opacity .35s ease, transform .5s ease; }
  .sb-illus.fade { opacity:0; transform:scale(.9) rotate(-4deg); }
  .sb-illus-photo { width:100%; height:100%; object-fit:cover; display:block; filter:sepia(0.12) saturate(0.95); }
  .sb-illus-caption { margin-top:20px; font-family:"Lora",serif; font-style:italic; letter-spacing:0.06em; color:#5A4A38; font-size:15px; text-align:center; transition:opacity .35s ease; }
  .sb-illus-caption.fade { opacity:0; }

  /* hover overlay inviting an upload */
  .sb-upload-hint { position:absolute; inset:0; z-index:2; display:flex; flex-direction:column; align-items:center; justify-content:center; gap:8px;
    background:rgba(36,19,9,0.62); opacity:0; transition:opacity .22s ease; text-align:center; padding:0 14%; }
  .sb-upload-frame:hover .sb-upload-hint, .sb-upload-frame.dragging .sb-upload-hint { opacity:1; }
  .sb-upload-hint svg { width:26px; height:26px; stroke:#F3E9D2; fill:none; stroke-width:1.6; stroke-linecap:round; stroke-linejoin:round; }
  .sb-upload-hint span { font-family:"Lora",serif; font-style:italic; font-size:12.5px; letter-spacing:0.04em; color:#F3E9D2; line-height:1.4; }

  .sb-photo-actions { position:absolute; bottom:6px; right:6px; display:flex; gap:6px; z-index:3; }
  .sb-photo-btn { width:32px; height:32px; border-radius:50%; display:flex; align-items:center; justify-content:center; cursor:pointer;
    background:linear-gradient(180deg,#4a3220,#2c1a10); border:1px solid rgba(184,134,59,0.55); box-shadow:0 3px 8px rgba(0,0,0,0.4); transition:transform .15s ease, box-shadow .15s ease; }
  .sb-photo-btn:hover { transform:scale(1.1); box-shadow:0 4px 12px rgba(0,0,0,0.5); }
  .sb-photo-btn svg { width:14px; height:14px; stroke:#D8A85B; fill:none; stroke-width:2; stroke-linecap:round; stroke-linejoin:round; }

  .sb-leaves { position:absolute; inset:0; transform-style:preserve-3d; }
  .sb-leaf { position:absolute; inset:0; transform-origin:0% 50%; transform-style:preserve-3d; will-change:transform; }
  .sb-leaf-face { position:absolute; inset:0; backface-visibility:hidden; background:#F3E9D2; padding:11% 10% 9% 10%; display:flex; flex-direction:column; overflow:hidden;
    background-image:repeating-linear-gradient(rgba(0,0,0,0.015) 0px,rgba(0,0,0,0.015) 1px,transparent 1px,transparent 3px); }
  .sb-leaf-face.back { transform:rotateY(180deg); background:#E9DFC4; }
  .sb-leaf-face.back::after { content:""; position:absolute; inset:0; background-image:repeating-linear-gradient(0deg, transparent 0 26px, rgba(43,33,24,0.05) 26px 27px); }
  .sb-leaf-face.front::before { content:""; position:absolute; top:0; bottom:0; left:0; width:34px; background:linear-gradient(90deg, rgba(0,0,0,0.14), transparent); pointer-events:none; }

  .sb-fold-shadow { position:absolute; inset:0; pointer-events:none; opacity:0; z-index:3;
    background:linear-gradient(100deg, transparent 40%, rgba(20,12,6,0.5) 55%, transparent 72%); }
  .sb-curl-highlight { position:absolute; top:0; bottom:0; right:0; width:26%; pointer-events:none; opacity:0; z-index:4;
    background:linear-gradient(90deg, transparent, rgba(255,255,255,0.7) 60%, transparent); }
  .sb-under-shadow { position:absolute; inset:-2% -6% -2% -2%; pointer-events:none; z-index:1; opacity:0;
    background:radial-gradient(ellipse at 15% 50%, rgba(0,0,0,0.35), transparent 65%); }

  .sb-eyebrow { font-family:"Lora",serif; font-size:12px; letter-spacing:0.2em; text-transform:uppercase; color:#B8863B; font-weight:600; margin-bottom:10px; flex-shrink:0; }
  .sb-title { font-family:"Playfair Display",serif; font-weight:700; font-size:clamp(19px,2.8vw,28px); color:#3D2418; margin:0 0 12px; line-height:1.15; flex-shrink:0; }
  .sb-rule { width:38px; height:2px; background:#B8863B; margin:2px 0 16px; border-radius:2px; flex-shrink:0; }
  .sb-text { font-size:clamp(13px,1.55vw,15.5px); line-height:1.85; color:#5A4A38; overflow-y:auto; font-family:"Lora",serif; flex:1; }
  .sb-text::first-letter { font-family:"Playfair Display",serif; font-size:2.2em; font-weight:700; color:#B8863B; float:left; line-height:0.9; padding-right:7px; padding-top:4px; }

  .sb-cover-face { position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; padding:0 10%; }
  .sb-cover-title { font-family:"Playfair Display",serif; font-weight:700; font-size:clamp(22px,3.4vw,32px); color:#3D2418; margin:0 0 12px; }
  .sb-cover-sub { font-family:"Lora",serif; font-style:italic; font-size:clamp(13px,1.6vw,16px); color:#5A4A38; }

  .sb-page-num { position:absolute; bottom:14px; right:16px; width:30px; height:30px; border-radius:50%; display:flex; align-items:center; justify-content:center;
    font-family:"Lora",serif; font-style:italic; color:#5A4A38; font-size:13px; background:#E4D3AD;
    box-shadow: 0 0 0 1px #F3E9D2, 0 0 0 2px #B8863B, inset 0 1px 3px rgba(43,33,24,0.18); }

  .sb-controls { display:flex; align-items:center; justify-content:center; gap:22px; margin-top:22px; }
  .sb-flip-btn { font-family:"Playfair Display",serif; font-size:13px; letter-spacing:0.08em; text-transform:uppercase;
    background:linear-gradient(180deg,#4a3220,#2c1a10); color:#D8A85B; border:1px solid rgba(184,134,59,0.5); border-radius:999px; padding:10px 22px;
    cursor:pointer; transition:transform 0.15s, box-shadow 0.15s, opacity 0.15s; box-shadow:0 4px 10px rgba(0,0,0,0.4); }
  .sb-flip-btn:hover:not(:disabled) { transform:translateY(-1px); box-shadow:0 6px 14px rgba(0,0,0,0.5); }
  .sb-flip-btn:active:not(:disabled) { transform:scale(0.97); }
  .sb-flip-btn:disabled { opacity:0.3; cursor:default; }
  .sb-indicator { font-family:"Lora",serif; font-style:italic; font-size:12px; color:#D8A85B; opacity:0.8; min-width:64px; text-align:center; }

  @media (max-width:640px){ .sb-book{ width:94vw; } }
`;

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export default function BookReader() {
  const total = PAGES.length;
  const [current, setCurrent] = useState(0);
  const [pageImages, setPageImages] = useState<(string | null)[]>(() => Array(total).fill(null));
  const [isDragging, setIsDragging] = useState(false);

  const leafRefs = useRef<(HTMLDivElement | null)[]>([]);
  const illusWrapRef = useRef<HTMLDivElement | null>(null);
  const illusRef = useRef<HTMLDivElement | null>(null);
  const captionRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const animatingRef = useRef(false);
  const currentRef = useRef(0); // mirrors `current` for use inside imperative animation code
  const pageImagesRef = useRef(pageImages);
  pageImagesRef.current = pageImages;

  // Give every leaf its resting stack z-index exactly once on mount.
  // (Deliberately outside JSX/state so React re-renders never reset it
  // mid-animation.)
  useEffect(() => {
    leafRefs.current.forEach((leaf, i) => {
      if (leaf) leaf.style.zIndex = String(total - i);
    });
  }, [total]);

  // Renders page `i`'s illustration. `srcOverride`, when given, is used
  // instead of reading from pageImagesRef — this lets a freshly-uploaded
  // photo paint immediately without waiting on a React re-render, so it can
  // never be attributed to the wrong page in the meantime.
  const renderIllus = useCallback((i: number, srcOverride?: string) => {
    const src = srcOverride ?? pageImagesRef.current[i] ?? PAGES[i].image;
    if (illusRef.current) {
      illusRef.current.innerHTML = `<img class="sb-illus-photo" src="${src}" alt="${PAGES[i].title}" />`;
    }
    if (captionRef.current) {
      captionRef.current.textContent = PAGES[i].caption;
    }
  }, []);

  // paint the first page immediately, no animation
  useEffect(() => {
    renderIllus(0);
  }, [renderIllus]);

  const setLeftPane = useCallback(
    (i: number) => {
      illusRef.current?.classList.add('fade');
      captionRef.current?.classList.add('fade');
      illusWrapRef.current?.classList.remove('turning');
      // force reflow so the animation restarts cleanly on every turn
      void illusWrapRef.current?.offsetWidth;
      illusWrapRef.current?.classList.add('turning');

      setTimeout(() => {
        renderIllus(i);
        illusRef.current?.classList.remove('fade');
        captionRef.current?.classList.remove('fade');
      }, 260);
      setTimeout(() => illusWrapRef.current?.classList.remove('turning'), 830);
    },
    [renderIllus]
  );

  // Drives one leaf through a physical-feeling turn: it rotates, but also
  // bulges toward the viewer and narrows slightly at the midpoint (as a real
  // sheet does when lifted and curved by a hand), with a fold-shadow and a
  // bright curl-highlight that travel along the page as it rolls over.
  const curlLeaf = useCallback((leaf: HTMLDivElement, forward: boolean, onDone: () => void) => {
    const duration = 820;
    const fromAngle = forward ? 0 : -180;
    const toAngle = forward ? -180 : 0;
    const foldShadow = leaf.querySelector<HTMLDivElement>('.sb-fold-shadow');
    const curlHi = leaf.querySelector<HTMLDivElement>('.sb-curl-highlight');
    const underShadow = leaf.querySelector<HTMLDivElement>('.sb-under-shadow');
    const start = performance.now();

    function frame(now: number) {
      const t = Math.min(1, (now - start) / duration);
      const e = easeInOutCubic(t);
      const angle = fromAngle + (toAngle - fromAngle) * e;
      const bulge = Math.sin(e * Math.PI); // 0 -> 1 -> 0, peaks mid-turn
      const squeeze = 1 - 0.16 * bulge; // page narrows as it curves
      const liftZ = 48 * bulge; // page lifts off the spread
      const skew = (forward ? -1 : 1) * 5 * bulge; // slight curve, not a flat hinge

      leaf.style.transform = `translateZ(${liftZ}px) rotateY(${angle}deg) scaleX(${squeeze}) skewY(${skew}deg)`;

      const shadowSide = angle < -90 ? '80deg' : '100deg';
      if (foldShadow) {
        foldShadow.style.background = `linear-gradient(${shadowSide}, transparent 38%, rgba(20,12,6,0.55) ${50 + bulge * 8}%, transparent ${74 + bulge * 6}%)`;
        foldShadow.style.opacity = (0.6 * bulge).toFixed(3);
      }
      if (curlHi) curlHi.style.opacity = (0.55 * bulge).toFixed(3);
      if (underShadow) underShadow.style.opacity = (0.7 * bulge).toFixed(3);

      if (t < 1) {
        requestAnimationFrame(frame);
      } else {
        leaf.style.transform = `rotateY(${toAngle}deg)`;
        if (foldShadow) foldShadow.style.opacity = '0';
        if (curlHi) curlHi.style.opacity = '0';
        if (underShadow) underShadow.style.opacity = '0';
        onDone();
      }
    }
    requestAnimationFrame(frame);
  }, []);

  const goNext = useCallback(() => {
    if (currentRef.current >= total - 1 || animatingRef.current) return;
    animatingRef.current = true;
    const idx = currentRef.current;
    const leaf = leafRefs.current[idx];
    if (leaf) leaf.style.zIndex = '1000';
    setLeftPane(idx + 1);
    if (leaf) {
      curlLeaf(leaf, true, () => {
        leaf.style.zIndex = '1';
        animatingRef.current = false;
      });
    }
    currentRef.current = idx + 1;
    setCurrent(idx + 1);
  }, [curlLeaf, setLeftPane, total]);

  const goBack = useCallback(() => {
    if (currentRef.current <= 0 || animatingRef.current) return;
    animatingRef.current = true;
    const idx = currentRef.current - 1;
    const leaf = leafRefs.current[idx];
    if (leaf) leaf.style.zIndex = '1000';
    setLeftPane(idx);
    if (leaf) {
      curlLeaf(leaf, false, () => {
        leaf.style.zIndex = String(total - idx);
        animatingRef.current = false;
      });
    }
    currentRef.current = idx;
    setCurrent(idx);
  }, [curlLeaf, setLeftPane, total]);

  const handleUploadClick = () => fileInputRef.current?.click();

  const applyImageFile = useCallback(
    (file: File | undefined | null) => {
      if (!file || !file.type.startsWith('image/')) return;
      // Lock in which page this upload belongs to *now* — if the user flips
      // pages before the file finishes reading, the photo still lands on the
      // page it was dropped on, never on whichever page happens to be open
      // once the read completes.
      const targetIndex = currentRef.current;
      const reader = new FileReader();
      reader.onload = () => {
        const dataUrl = reader.result as string;
        setPageImages(prev => {
          if (prev[targetIndex] === dataUrl) return prev;
          const next = [...prev];
          next[targetIndex] = dataUrl;
          return next;
        });
        // Only repaint the visible circle if we're still on that same page.
        if (currentRef.current === targetIndex) {
          renderIllus(targetIndex, dataUrl);
        }
      };
      reader.readAsDataURL(file);
    },
    [renderIllus]
  );

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    applyImageFile(e.target.files?.[0]);
    e.target.value = '';
  };

  const handleRemovePhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    const targetIndex = currentRef.current;
    setPageImages(prev => {
      if (prev[targetIndex] == null) return prev;
      const next = [...prev];
      next[targetIndex] = null;
      return next;
    });
    renderIllus(targetIndex);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };
  const handleDragLeave = () => setIsDragging(false);
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    applyImageFile(e.dataTransfer.files?.[0]);
  };

  const hasCustomImage = Boolean(pageImages[current]);

  return (
    <section className="sb-wrap">
      <style>{css}</style>

      <div className="sb-kicker">The Storybook Reader</div>

      <div className="sb-book">
        <div className="sb-cover" />
        <div className="sb-spine" />

        {/* LEFT PAGE — image only. Click, or drag a file, to set this page's picture. */}
        <div className="sb-page-left">
          <div className="sb-edge left"><span /><span /></div>
          <div className="sb-illus-wrap" ref={illusWrapRef}>
            <div
              className={`sb-upload-frame${isDragging ? ' dragging' : ''}`}
              onClick={handleUploadClick}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              role="button"
              tabIndex={0}
              title="Click or drop an image to illustrate this page"
            >
              <div className="sb-illus" ref={illusRef} />
              <div className="sb-upload-hint">
                <svg viewBox="0 0 24 24">
                  <path d="M4 16.5V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2.5M7 9l5-5 5 5M12 4v13" />
                </svg>
                <span>{hasCustomImage ? 'Replace photo' : 'Click or drop a photo'}</span>
              </div>
              <div className="sb-photo-actions">
                {hasCustomImage && (
                  <div
                    className="sb-photo-btn"
                    title="Remove — use the original illustration"
                    onClick={handleRemovePhoto}
                  >
                    <svg viewBox="0 0 24 24"><path d="M18 6L6 18M6 6l12 12" /></svg>
                  </div>
                )}
              </div>
            </div>
            <div className="sb-illus-caption" ref={captionRef} />
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            style={{ display: 'none' }}
            onChange={handleFileChange}
          />
        </div>

        {/* RIGHT PAGE — text only, no imagery. */}
        <div className="sb-page-right">
          <div className="sb-edge right"><span /><span /></div>
          <div className="sb-leaves">
            {PAGES.map((page, i) => (
              <div
                className="sb-leaf"
                key={i}
                ref={el => { leafRefs.current[i] = el; }}
              >
                <div className="sb-under-shadow" />
                <div className="sb-leaf-face front">
                  {page.cover ? (
                    <div className="sb-cover-face">
                      <div className="sb-cover-title">{page.title}</div>
                      <div className="sb-cover-sub">{page.subtitle}</div>
                    </div>
                  ) : (
                    <>
                      <div className="sb-eyebrow">Chapter {i}</div>
                      <div className="sb-title">{page.title}</div>
                      <div className="sb-rule" />
                      <div className="sb-text">{page.text}</div>
                    </>
                  )}
                  <div className="sb-page-num">{i + 1}</div>
                </div>
                <div className="sb-leaf-face back" />
                <div className="sb-fold-shadow" />
                <div className="sb-curl-highlight" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="sb-controls">
        <button className="sb-flip-btn" onClick={goBack} disabled={current === 0}>
          Back
        </button>
        <span className="sb-indicator">{current + 1} / {total}</span>
        <button className="sb-flip-btn" onClick={goNext} disabled={current === total - 1}>
          Next
        </button>
      </div>
    </section>
  );
}