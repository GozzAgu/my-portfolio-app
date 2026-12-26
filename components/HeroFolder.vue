<template>
  <button type="button" class="folder-wrap" aria-label="Open my projects" @click="$emit('open')">
    <span class="folder" aria-hidden="true">
      <span class="back" />
      <span v-for="(src, i) in images.slice(0, 3)" :key="src" class="paper" :class="`paper-${i + 1}`">
        <img :src="src" alt="" width="1440" height="810" decoding="sync" />
        <span class="line w-3/4" />
        <span class="line w-1/2" />
      </span>
      <span class="front">
        <span class="glass" />
        <svg class="edge" viewBox="0 0 400 230" fill="none">
          <defs>
            <linearGradient id="folder-edge" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stop-color="#fff" stop-opacity="0.75" />
              <stop offset="0.5" stop-color="#fff" stop-opacity="0.12" />
              <stop offset="1" stop-color="#fff" stop-opacity="0.35" />
            </linearGradient>
          </defs>
          <path :d="FRONT" stroke="url(#folder-edge)" stroke-width="1.5" />
        </svg>
        <span class="engraving font-display">
          <span data-bug-avoid class="engraving-name">Franklin Agu</span>
          <span data-bug-avoid class="engraving-role">Software Engineer</span>
        </span>
      </span>
      <span class="tag font-display">
        <span data-bug-avoid class="tag-number">6</span>
        <span data-bug-avoid class="tag-text">Years Experience</span>
      </span>
    </span>
  </button>
</template>

<script setup>
defineProps({ images: { type: Array, required: true } });
defineEmits(["open"]);

/* Must match the clip-path on .glass */
const FRONT =
  "M22 1H176C196 1 204 8 214 20L232 42C240 51 248 56 262 56H378C392 56 401 66 399 80L382 208C380 222 370 229 356 229H44C30 229 20 222 18 208L1 22C0 9 9 1 22 1Z";
</script>

<style scoped>
/* Drawn at 400x312 and scaled, because clip-path: path() only takes fixed pixels. */
.folder-wrap {
  --s: 0.78;
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
  display: block;
  flex-shrink: 0;
  width: calc(400px * var(--s));
  height: calc(312px * var(--s));
  border-radius: 24px;
}

@media (min-width: 640px) {
  .folder-wrap {
    --s: 1;
  }
}

@media (min-width: 1024px) {
  .folder-wrap {
    --s: 0.9;
  }
}

@media (min-width: 1280px) and (min-height: 860px) {
  .folder-wrap {
    --s: 1;
  }
}

.folder {
  position: relative;
  display: block;
  width: 400px;
  height: 312px;
  transform: scale(var(--s));
  transform-origin: 0 0;
  perspective: 1100px;
}

.folder span {
  display: block;
}

.back {
  position: absolute;
  inset: 8px 18px 6px;
  border-radius: 26px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  background: linear-gradient(180deg, #5d636e, #23262d);
  box-shadow: 0 30px 50px -24px rgba(17, 19, 24, 0.55);
}

.dark .back {
  background: linear-gradient(180deg, #2b2e35, #15171c);
  box-shadow: 0 30px 60px -20px #000;
}

.paper {
  position: absolute;
  width: 230px;
  height: 210px;
  padding: 9px;
  border-radius: 14px;
  background: linear-gradient(180deg, #fff, #dfe2e7);
  box-shadow: 0 8px 20px -8px rgba(0, 0, 0, 0.45);
  transform: translateY(var(--lift, 0)) rotate(var(--tilt));
  transition: transform 0.6s var(--ease);
  animation: paper-in 0.9s var(--ease) backwards;
}

.paper img {
  display: block;
  width: 100%;
  height: auto;
  border-radius: 7px;
}

.line {
  height: 7px;
  margin-top: 10px;
  border-radius: 4px;
  background: #c3c8d0;
}

.paper-1 {
  left: 142px;
  top: 40px;
  --tilt: 9deg;
  animation-delay: 0.15s;
}

.paper-2 {
  left: 104px;
  top: 20px;
  --tilt: 3deg;
  animation-delay: 0.25s;
}

.paper-3 {
  left: 48px;
  top: 12px;
  --tilt: -7deg;
  animation-delay: 0.35s;
}

.front {
  position: absolute;
  left: 0;
  bottom: 0;
  width: 400px;
  height: 230px;
  transform-origin: 50% 100%;
  transition: transform 0.6s var(--ease);
}

.glass {
  position: absolute;
  inset: 0;
  clip-path: path("M22 1H176C196 1 204 8 214 20L232 42C240 51 248 56 262 56H378C392 56 401 66 399 80L382 208C380 222 370 229 356 229H44C30 229 20 222 18 208L1 22C0 9 9 1 22 1Z");
  background: linear-gradient(165deg, rgba(255, 255, 255, 0.42), rgba(190, 196, 206, 0.3) 45%, rgba(90, 96, 108, 0.5));
  -webkit-backdrop-filter: blur(9px);
  backdrop-filter: blur(9px);
}

.dark .glass {
  background: linear-gradient(165deg, rgba(255, 255, 255, 0.3), rgba(150, 155, 165, 0.2) 45%, rgba(40, 43, 50, 0.55));
}

.edge {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
}

.engraving {
  position: absolute;
  inset: 96px 0 auto;
  text-align: center;
  color: rgba(17, 19, 24, 0.72);
  text-shadow: 0 1px 0 rgba(255, 255, 255, 0.45);
}

.engraving-name {
  font-size: 34px;
  font-weight: 800;
  line-height: 1.2;
}

.engraving-role {
  margin-top: 4px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.3em;
  text-transform: uppercase;
}

.tag {
  position: absolute;
  right: -26px;
  top: 48px;
  padding: 7px 12px 8px;
  border-radius: 9px;
  text-align: center;
  color: #1c1403;
  background: linear-gradient(120deg, #fde047, #f59e0b);
  box-shadow: 0 8px 26px -4px rgba(245, 158, 11, 0.6);
  transform: rotate(-13deg);
  transition: transform 0.6s var(--ease);
}

.tag-number {
  font-size: 30px;
  font-weight: 800;
  line-height: 1;
}

.tag-text {
  margin-top: 2px;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0;
  line-height: 1.2;
  white-space: nowrap;
}

.folder-wrap:hover .paper,
.folder-wrap:focus-visible .paper {
  --lift: -22px;
}

.folder-wrap:hover .paper-1,
.folder-wrap:focus-visible .paper-1 {
  --lift: -12px;
  --tilt: 13deg;
}

.folder-wrap:hover .paper-3,
.folder-wrap:focus-visible .paper-3 {
  --tilt: -11deg;
}

.folder-wrap:hover .front,
.folder-wrap:focus-visible .front {
  transform: rotateX(-16deg);
}

.folder-wrap:hover .tag,
.folder-wrap:focus-visible .tag {
  transform: translate(6px, -8px) rotate(-7deg);
}

/* --p comes from the hero's scroll track. Separate translate/scale/rotate leave transform to the hover. */
@media (min-width: 1024px) and (min-height: 760px) and (prefers-reduced-motion: no-preference),
  (max-width: 1023px) and (orientation: portrait) and (prefers-reduced-motion: no-preference) {
  /* Trims the blank lower half as the page grows, leaving a framed screenshot */
  .paper {
    height: calc(210px - var(--p, 0) * 71px);
    overflow: hidden;
  }

  .line {
    opacity: calc(1 - var(--p, 0) * 1.6);
  }

  .tag {
    translate: calc(var(--p, 0) * 700px) calc(var(--p, 0) * -500px);
    rotate: calc(var(--p, 0) * 300deg);
  }
}

@media (min-width: 1024px) and (min-height: 760px) and (prefers-reduced-motion: no-preference) {
  .paper-1 {
    translate: calc(var(--p, 0) * 560px) calc(var(--p, 0) * -140px);
    scale: calc(1 + var(--p, 0) * 1.4);
    rotate: calc(var(--p, 0) * 3deg);
  }

  .paper-2 {
    translate: calc(var(--p, 0) * -580px) calc(var(--p, 0) * -115px);
    scale: calc(1 + var(--p, 0) * 1.4);
    rotate: calc(var(--p, 0) * -14deg);
  }

  .paper-3 {
    translate: calc(var(--p, 0) * 37px) calc(var(--p, 0) * -75px);
    scale: calc(1 + var(--p, 0) * 2.7);
    rotate: calc(var(--p, 0) * 7deg);
  }

  .front,
  .back {
    translate: 0 calc(var(--p, 0) * 760px);
  }

  .front {
    rotate: calc(var(--p, 0) * -14deg);
  }

  .back {
    rotate: calc(var(--p, 0) * 10deg);
  }
}

/* Tall screens: the pages fan out as a vertical stack where the title and folder were */
@media (max-width: 1023px) and (orientation: portrait) and (prefers-reduced-motion: no-preference) {
  .folder {
    --grow: 0.85;
    --side: 0.6;
    --mid: -37px;
    --up: -222px;
    --down: 118px;
  }

  .paper-1 {
    translate: calc(var(--p, 0) * -32px) calc(var(--p, 0) * var(--down));
    scale: calc(1 + var(--p, 0) * var(--side));
    rotate: calc(var(--p, 0) * -4deg);
  }

  .paper-2 {
    translate: calc(var(--p, 0) * -44px) calc(var(--p, 0) * var(--up));
    scale: calc(1 + var(--p, 0) * var(--side));
    rotate: calc(var(--p, 0) * -9deg);
  }

  .paper-3 {
    translate: calc(var(--p, 0) * 37px) calc(var(--p, 0) * var(--mid));
    scale: calc(1 + var(--p, 0) * var(--grow));
    rotate: calc(var(--p, 0) * 7deg);
  }

  .front,
  .back {
    translate: 0 calc(var(--p, 0) * 260px);
    opacity: calc(1.2 - var(--p, 0) * 2.4);
  }
}

@media (max-width: 1023px) and (orientation: portrait) and (prefers-reduced-motion: no-preference) and (min-width: 640px) {
  .folder {
    --grow: 1.4;
    --side: 1;
    --mid: -120px;
    --up: -370px;
    --down: 90px;
  }
}

@keyframes paper-in {
  from {
    opacity: 0;
    transform: translateY(90px) rotate(0deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .paper {
    animation: none;
  }
}
</style>
