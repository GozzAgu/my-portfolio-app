<template>
  <div
    class="portfolio min-h-screen flex flex-col relative transition-colors duration-500"
    :class="{ 'reveal-ready': revealReady }"
  >
    <!-- Atmosphere -->
    <div class="pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div class="absolute inset-0 bg-paper" />
      <div class="atmosphere-mesh absolute -top-32 left-1/2 h-[42rem] w-[42rem] -translate-x-1/2 rounded-full opacity-70 blur-3xl" />
      <div class="atmosphere-mesh-secondary absolute bottom-0 right-0 h-[28rem] w-[28rem] translate-x-1/4 translate-y-1/4 rounded-full opacity-50 blur-3xl" />
      <div class="absolute inset-0 noise-overlay opacity-[0.035]" />
    </div>

    <!-- Top nav -->
    <header class="fixed inset-x-0 top-0 z-50">
      <div data-fx-bar class="scroll-bar" aria-hidden="true" />
      <div
        class="border-b backdrop-blur-xl transition-colors duration-500 border-black/5 bg-[#f5f6f8]/80 dark:border-white/10 dark:bg-[#0b0d12]/80"
      >
        <nav
          class="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8"
          aria-label="Main navigation"
        >
          <button
            type="button"
            class="group flex min-w-0 items-center gap-3"
            @click="onLogoClick"
          >
            <span
              class="logo-mark font-display flex h-9 w-9 items-center justify-center rounded-xl text-sm font-bold transition-colors duration-500 bg-[#111318] text-white dark:bg-white dark:text-[#0b0d12]"
              :class="{ 'is-spinning': logoSpinning }"
            >
              G
            </span>
            <span
              class="font-display hidden text-sm font-semibold leading-normal tracking-tight sm:block text-[#111318] dark:text-white"
            >
              Franklin Agu
            </span>
          </button>

          <div class="hidden items-center gap-6 text-sm lg:flex xl:gap-8">
            <a
              v-for="link in navLinks"
              :key="link.href"
              :href="link.href"
              class="nav-link font-medium transition-colors duration-300 text-[#111318]/55 hover:text-[#111318] dark:text-white/65 dark:hover:text-white"
            >
              {{ link.label }}
            </a>
          </div>

          <div class="flex items-center gap-2">
            <ClientOnly>
              <QuestBadge />
            </ClientOnly>
            <button
              type="button"
              class="hidden items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-50 lg:inline-flex bg-[#111318] text-white hover:bg-[#111318]/90 dark:bg-white dark:text-[#0b0d12] dark:hover:bg-white/90"
              :disabled="cvExporting"
              @click="exportCvToWord"
            >
              {{ cvExporting ? "Preparing…" : "Download CV" }}
            </button>
            <button
              type="button"
              class="rounded-xl p-2.5 transition-colors duration-300 text-[#111318]/70 hover:bg-black/5 dark:text-white/70 dark:hover:bg-white/10"
              aria-label="Open terminal"
              title="Terminal (press /)"
              @click="openTerminal"
            >
              <Icon icon="ph:terminal-window" class="h-5 w-5" />
            </button>
            <button
              type="button"
              class="rounded-xl p-2.5 transition-colors duration-300 lg:hidden [-webkit-tap-highlight-color:transparent] text-[#111318]/70 hover:bg-black/5 dark:text-white/70 dark:hover:bg-white/10"
              :aria-expanded="navOpen"
              aria-controls="mobile-nav-menu"
              :aria-label="navOpen ? 'Close menu' : 'Open menu'"
              @click="navOpen = !navOpen"
            >
              <Icon :icon="navOpen ? 'ph:x' : 'ph:list'" class="h-5 w-5" />
            </button>
          </div>
        </nav>
      </div>

      <div
        id="mobile-nav-menu"
        v-show="navOpen"
        class="border-b px-5 py-3 backdrop-blur-xl lg:hidden border-black/5 bg-[#f5f6f8]/95 dark:border-white/10 dark:bg-[#0b0d12]/95"
      >
        <div class="mx-auto flex max-w-6xl flex-col gap-1">
          <a
            v-for="link in navLinks"
            :key="link.href"
            :href="link.href"
            class="rounded-xl px-3 py-3 text-sm font-medium transition-colors duration-300 text-[#111318]/80 hover:bg-black/5 dark:text-white/80 dark:hover:bg-white/10"
            @click="navOpen = false"
          >
            {{ link.label }}
          </a>
          <button
            type="button"
            class="mt-2 rounded-xl px-3 py-3 text-left text-sm font-semibold transition-colors duration-300 disabled:opacity-50 bg-[#111318] text-white dark:bg-white dark:text-[#0b0d12]"
            :disabled="cvExporting"
            @click="exportCvToWord(); navOpen = false"
          >
            {{ cvExporting ? "Preparing…" : "Download CV" }}
          </button>
        </div>
      </div>
    </header>

    <main class="relative z-10 flex-grow">
      <!-- Hero -->
      <div data-fx="pin" class="hero-track">
      <section
        ref="heroSection"
        class="hero glow-panel relative flex min-h-[100svh] items-center !rounded-t-none pb-36 pt-28 lg:pb-16 lg:pt-24"
        @pointermove="onHeroPointerMove"
      >
        <div class="hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />
        <ClientOnly>
          <BugHunt
            class="hero-bugs"
            ref="bugHunt"
            @spawn="onBugsSpawn"
            @squash="onBugSquash"
            @cleared="onBugsCleared"
          />
        </ClientOnly>
        <div class="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
          <h1 data-bug-avoid class="hero-title font-display mx-auto w-fit">
            <span class="sr-only">Franklin Agu. </span>
            <span class="hero-line hero-line-1">Explore my</span>
            <span class="hero-line hero-line-2">Software Engineering</span>
            <span class="hero-word">
              <span class="sr-only">Portfolio</span>
              <span class="hero-metal" aria-hidden="true">Portfoli</span><span class="hero-o" aria-hidden="true"><span class="hero-metal">o</span><span class="hero-medal"><Icon icon="ph:code-bold" /></span></span>
            </span>
          </h1>

          <div class="mt-6 grid items-end justify-items-center gap-10 lg:mt-4 lg:grid-cols-[1fr_auto_1fr] lg:gap-8 xl:gap-14">
            <HeroFolder class="lg:order-2" :images="folderImages" @open="scrollToSection('projects')" />

            <div class="hero-copy w-full space-y-6 lg:order-1">
              <p data-bug-avoid class="text-base leading-[1.7] text-[#3a3f4b] dark:text-white/85 sm:text-lg lg:text-base">
                I'm Franklin Agu, a software engineer. Six years across software engineering and technical support, resolving production issues in web apps, agentic services and serverless architectures.
              </p>
            <div data-bug-avoid class="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <button
                type="button"
                class="group inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3.5 text-sm font-semibold transition-all duration-300 bg-[#111318] text-white hover:bg-[#111318]/90 dark:bg-white dark:text-[#0b0d12] dark:hover:bg-white/90"
                @click="scrollToSection('projects')"
              >
                See my work
                <Icon icon="ph:arrow-right" class="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
              <button
                type="button"
                class="inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-3.5 text-sm font-semibold transition-all duration-300 border-black/10 text-[#111318] hover:bg-black/[0.03] dark:border-white/15 dark:text-white dark:hover:bg-white/5"
                @click="scrollToSection('contact')"
              >
                Get in touch
              </button>
            </div>
            <div data-bug-avoid
              class="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#5b6270] dark:text-white/80"
              aria-live="polite"
            >
              <span v-if="bugsRemaining !== null" class="inline-flex items-center gap-2">
                <Icon :icon="bugsRemaining ? 'ph:bug-beetle-fill' : 'ph:shield-check-fill'" class="h-4 w-4 text-teal-600" />
                <template v-if="bugsRemaining">
                  <span class="font-semibold tabular-nums text-[#111318] dark:text-white/80">{{ bugsRemaining }}</span>
                  {{ bugsRemaining === 1 ? "bug" : "bugs" }} loose in production. Catch them.
                </template>
                <template v-else>
                  All clear. Incident resolved.
                  <button type="button" class="font-semibold text-teal-700 underline-offset-4 hover:underline dark:text-teal-300" @click="redeploy">
                    Deploy again
                  </button>
                </template>
              </span>
              <span class="hidden items-center gap-1.5 sm:inline-flex">
                Press
                <kbd class="kbd border-black/10 text-[#111318]/70 dark:border-white/15 dark:text-white/85">/</kbd>
                for the terminal
              </span>
            </div>
            </div>

            <dl data-bug-avoid class="hero-panel hidden w-full space-y-5 lg:order-3 lg:block xl:pl-6">
              <div>
                <dt class="text-xs font-semibold uppercase tracking-[0.22em] text-[#5b6270] dark:text-white/80">Based in</dt>
                <dd class="mt-1.5 font-display text-lg font-semibold text-[#111318] dark:text-white">Derby, England, UK</dd>
                <dd class="mt-1 text-sm leading-relaxed text-[#5b6270] dark:text-white/80">Happy to cover weekend and holiday on-call rotations</dd>
              </div>
              <div class="border-t border-black/10 pt-5 dark:border-white/10">
                <dt class="text-xs font-semibold uppercase tracking-[0.22em] text-[#5b6270] dark:text-white/80">Focus</dt>
                <dd class="mt-1.5 text-sm leading-relaxed text-[#3a3f4b] dark:text-white/85">Production troubleshooting · Vercel · Nuxt.js · TypeScript</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
      </div>

      <!-- About -->
      <section id="about" class="mx-auto max-w-6xl px-5 py-20 scroll-mt-4 sm:scroll-mt-0 sm:px-8 sm:py-32">
        <h2 class="section-kicker" data-reveal>01 · About</h2>
        <p
          data-fx="enter"
          class="mt-6 max-w-4xl font-display text-[1.7rem] font-medium !leading-[1.3] text-white sm:text-4xl lg:text-[2.75rem]"
          :style="{ '--n': statement.length }"
        >
          <template v-for="(word, index) in statement" :key="index"><span class="word" :style="{ '--i': index }">{{ word }}</span>{{ " " }}</template>
        </p>

        <dl class="mt-14 border-b border-white/10 sm:mt-20">
          <div
            v-for="(group, index) in skillGroups"
            :key="group.title"
            class="grid gap-3 border-t border-white/10 py-5 sm:grid-cols-[220px_1fr] sm:items-center sm:gap-10"
            :style="{ '--reveal-delay': `${index * 60}ms` }"
            data-reveal
          >
            <dt class="text-sm text-white/65">{{ group.title }}</dt>
            <dd class="flex flex-wrap gap-2">
              <span
                v-for="skill in splitSkills(group.items)"
                :key="skill"
                class="skill inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-sm leading-snug"
                :style="{ '--c': skillStyle(skill, group).color }"
              >
                <Icon :icon="skillStyle(skill, group).icon" class="skill-icon h-4 w-4 shrink-0" aria-hidden="true" />
                {{ skill }}
              </span>
            </dd>
          </div>
        </dl>
      </section>

      <!-- Projects -->
      <section id="projects" class="mx-auto max-w-6xl px-5 py-16 scroll-mt-8 sm:scroll-mt-0 sm:px-8 sm:py-24">
        <div class="mb-10 sm:mb-12 max-w-2xl space-y-4" data-reveal>
          <p class="section-kicker">02 · Projects</p>
          <h2 class="font-display text-4xl font-bold leading-[1.2] tracking-tight pb-[0.1em] sm:text-5xl text-[#111318] dark:text-white">
            Selected work
          </h2>
          <p class="text-lg text-[#5b6270] dark:text-white/65">
            Things I've designed, built, and shipped.
          </p>
        </div>

        <div data-fx="enter" class="swing-stage mb-12 sm:mb-16">
        <article
          class="swing overflow-hidden rounded-[2rem] border border-black/5 bg-white/70 dark:border-white/10 dark:bg-white/[0.03]"
        >
          <a
            :href="storvv.url"
            target="_blank"
            rel="noopener noreferrer"
            class="group block overflow-hidden border-b border-black/5 dark:border-white/10"
            @click="quest.unlock('project')"
          >
            <img
              :src="storvv.image"
              :alt="storvv.imageAlt"
              width="2160"
              height="1215"
              loading="lazy"
              decoding="async"
              class="block aspect-video h-auto w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.015]"
            />
          </a>
          <div class="p-6 sm:p-10 lg:p-12">
            <div class="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div class="max-w-2xl">
                <p class="text-sm font-medium text-teal-800 dark:text-teal-300">Featured · Founder and engineer</p>
                <h3 class="mt-2 font-display text-3xl font-bold leading-[1.15] tracking-tight text-[#111318] dark:text-white sm:text-4xl">
                  {{ storvv.name }}
                </h3>
                <p class="mt-3 text-base leading-relaxed text-[#3a3f4b] dark:text-white/70 sm:text-lg">
                  {{ storvv.summary }}
                </p>
              </div>
              <a
                :href="storvv.url"
                target="_blank"
                rel="noopener noreferrer"
                class="group inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[#111318] px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-[#111318]/90 dark:bg-white dark:text-[#0b0d12] dark:hover:bg-white/90"
                @click="quest.unlock('project')"
              >
                Visit {{ storvv.host }}
                <Icon icon="ph:arrow-up-right" class="h-4 w-4" />
              </a>
            </div>
            <dl class="mt-8 grid gap-6 border-t border-black/5 pt-8 dark:border-white/10 md:grid-cols-3 md:gap-10">
              <div v-for="part in storvv.story" :key="part.title">
                <dt class="font-display text-base font-semibold text-[#111318] dark:text-white">{{ part.title }}</dt>
                <dd class="mt-2 text-sm leading-relaxed text-[#5b6270] dark:text-white/65">{{ part.text }}</dd>
              </div>
            </dl>
          </div>
        </article>
        </div>

      </section>

      <section aria-label="More projects" class="-mt-16 pb-16 sm:-mt-24 sm:pb-24">
        <div data-fx="pin" class="rail-track" :style="{ '--cards': projects.length }">
        <div class="rail-stage mx-auto max-w-6xl">
        <p class="rail-title font-display" aria-hidden="true">More work</p>
        <div ref="projectRail"
          @focusin="onRailFocus"
          class="project-rail flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 scroll-px-5 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-8 lg:grid-cols-3">
          <a
            v-for="(project, index) in projects"
            :key="project.name"
            :href="project.url"
            target="_blank"
            rel="noopener noreferrer"
            class="tilt-card group relative flex w-[82%] shrink-0 snap-start flex-col rounded-2xl border p-5 sm:w-auto border-black/5 bg-white/60 hover:border-black/10 hover:bg-white dark:border-white/10 dark:bg-white/[0.02] dark:hover:border-white/20 dark:hover:bg-white/[0.04]"
            :style="{ '--reveal-delay': `${(index % 3) * 80}ms` }"
            data-reveal
            @pointermove="onCardMove"
            @pointerleave="onCardLeave"
            @click="quest.unlock('project')"
          >
            <img
              :src="project.image"
              :alt="`Screenshot of the ${project.name} website`"
              width="1440"
              height="810"
              loading="lazy"
              decoding="async"
              class="mb-5 aspect-video h-auto w-full rounded-xl border border-black/5 object-cover object-top dark:border-white/10"
            />
            <div class="mb-3 flex items-start justify-between gap-4">
              <p class="text-xs font-semibold uppercase tracking-[0.18em] text-[#5b6270] dark:text-white/65">
                {{ project.tag }}
              </p>
              <Icon
                icon="ph:arrow-up-right"
                class="h-5 w-5 shrink-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 text-black/25 group-hover:text-[#111318] dark:text-white/65 dark:group-hover:text-white"
              />
            </div>
            <h3 class="font-display text-xl font-semibold leading-snug tracking-tight pb-[0.08em] text-[#111318] dark:text-white">
              {{ project.name }}
            </h3>
            <p class="mt-3 flex-grow text-sm leading-relaxed text-[#5b6270] dark:text-white/65">
              {{ project.description }}
            </p>
            <p class="mt-6 text-xs text-[#5b6270] dark:text-white/65">
              {{ project.host }}
            </p>
          </a>
        </div>
        <div class="rail-line" aria-hidden="true" />
        </div>
        </div>
      </section>

      <!-- Experience -->
      <section id="experience" data-fx="panel" class="glow-panel panel-open relative scroll-mt-4 sm:scroll-mt-0">
        <div class="mx-auto max-w-6xl px-5 pb-48 pt-20 sm:px-8 sm:pb-64 sm:pt-32">
          <div data-reveal>
            <p class="section-kicker">03 · Experience</p>
            <h2 class="mt-6 font-display text-[1.7rem] font-medium !leading-[1.3] text-white sm:text-4xl lg:text-[2.75rem]">
              Where I've worked
            </h2>
          </div>

          <div class="mt-10 border-b border-white/10 sm:mt-14">
            <details
              v-for="(job, index) in experienceTabs"
              :key="job.label"
              class="job group border-t border-white/10"
              :open="index === 0"
              data-reveal
            >
              <summary class="grid cursor-pointer grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1.5 py-6 sm:grid-cols-[220px_1fr_auto] sm:gap-x-10 sm:py-7">
                <span class="col-start-1 row-start-1 text-sm tabular-nums text-white/65">{{ job.date.replace(" - ", " – ") }}</span>
                <span class="col-start-1 row-start-2 sm:col-start-2 sm:row-start-1">
                  <h3 class="font-display text-xl font-medium text-white sm:text-2xl">{{ job.role }}</h3>
                  <span class="mt-0.5 block text-sm text-white/65">{{ job.company }}</span>
                </span>
                <Icon
                  icon="ph:plus"
                  class="col-start-2 row-span-2 row-start-1 h-5 w-5 text-white/65 transition-transform duration-300 group-open:rotate-45 group-hover:text-white sm:col-start-3 sm:row-span-1"
                />
              </summary>
              <ul class="max-w-2xl list-outside list-disc space-y-3 pb-8 pl-5 marker:text-white/45 sm:ml-[260px]">
                <li
                  v-for="item in job.timeline"
                  :key="item.title"
                  class="text-[0.95rem] leading-relaxed text-white/75"
                >
                  {{ item.description }}
                </li>
              </ul>
            </details>
          </div>
        </div>
      </section>

      <!-- Education -->
      <section class="mx-auto max-w-6xl px-5 py-16 scroll-mt-8 sm:scroll-mt-0 sm:px-8 sm:py-24">
        <div class="mb-10 sm:mb-12 space-y-4" data-reveal>
          <p class="section-kicker">04 · Education</p>
          <h2 class="font-display text-4xl font-bold leading-[1.2] tracking-tight pb-[0.1em] sm:text-5xl text-[#111318] dark:text-white">
            Education
          </h2>
        </div>
        <div class="grid gap-0 border-t md:grid-cols-2 border-black/5 dark:border-white/10" data-reveal>
          <div
            v-for="(edu, index) in education"
            :key="edu.degree"
            class="py-8 md:pr-10 border-black/5 dark:border-white/10"
            :class="index === 0 ? 'md:border-r md:pr-12' : 'md:pl-12'"
          >
            <p class="text-sm tabular-nums text-[#5b6270] dark:text-white/65">{{ edu.year }}</p>
            <h3 class="font-display mt-3 text-xl font-semibold leading-snug tracking-tight pb-[0.08em] sm:text-2xl text-[#111318] dark:text-white">
              {{ edu.degree }}
            </h3>
            <p class="mt-2 text-sm text-[#5b6270] dark:text-white/65">{{ edu.school }}</p>
          </div>
        </div>
      </section>

      <!-- Arcade -->
      <section id="arcade" class="mx-auto max-w-6xl px-5 py-16 scroll-mt-8 sm:scroll-mt-0 sm:px-8 sm:py-24">
        <div class="mb-10 sm:mb-12 max-w-2xl space-y-4" data-reveal>
          <p class="section-kicker">05 · Arcade</p>
          <h2 class="font-display text-4xl font-bold leading-[1.2] tracking-tight pb-[0.1em] sm:text-5xl text-[#111318] dark:text-white">
            Take a break
          </h2>
          <p class="text-lg text-[#5b6270] dark:text-white/65">
            A few mini games I built into this site. Every one earns XP.
          </p>
        </div>

        <div data-fx="enter" class="deal grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <button
            v-for="(game, index) in arcadeGames"
            :key="game.id"
            type="button"
            class="tilt-card group relative flex flex-col rounded-2xl border p-6 text-left border-black/5 bg-white/60 hover:border-black/10 hover:bg-white dark:border-white/10 dark:bg-white/[0.02] dark:hover:border-white/20 dark:hover:bg-white/[0.04]"
            :style="{ '--i': index }"
            @pointermove="onCardMove"
            @pointerleave="onCardLeave"
            @click="game.run"
          >
            <span
              class="arcade-icon mb-8 flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-700/10 text-teal-800 dark:bg-teal-400/10 dark:text-teal-300"
            >
              <Icon :icon="game.icon" class="h-6 w-6" />
            </span>
            <span class="font-display text-xl font-semibold leading-snug tracking-tight pb-[0.08em] text-[#111318] dark:text-white">
              {{ game.title }}
            </span>
            <span class="mt-2 flex-grow text-sm leading-relaxed text-[#5b6270] dark:text-white/65">
              {{ game.description }}
            </span>
            <span class="mt-6 flex items-center justify-between gap-3 text-xs">
              <span class="tabular-nums text-[#5b6270] dark:text-white/65">{{ game.stat }}</span>
              <span class="inline-flex items-center gap-1 font-semibold text-teal-800 dark:text-teal-300">
                {{ game.action }}
                <Icon icon="ph:arrow-right-bold" class="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </span>
          </button>
        </div>
      </section>

      <!-- Contact -->
      <section id="contact" data-fx="panel" class="glow-panel panel-open relative scroll-mt-8 sm:scroll-mt-0">
        <div class="mx-auto max-w-6xl px-5 pt-16 sm:px-8 sm:pt-24 pb-28 sm:pb-36">
        <div class="mb-10 sm:mb-12 space-y-4" data-reveal>
          <p class="section-kicker">06 · Contact</p>
          <h2 class="font-display text-4xl font-bold leading-[1.2] tracking-tight pb-[0.1em] sm:text-5xl text-[#111318] dark:text-white">
            Get in touch
          </h2>
        </div>

        <div
          class="overflow-hidden rounded-[2rem] border border-black/5 bg-white/70 backdrop-blur-xl dark:border-white/15 dark:bg-[#0b0d12]/55"
          data-reveal
        >
          <div class="grid lg:grid-cols-5">
            <div class="flex flex-col justify-between gap-10 p-8 sm:p-12 lg:col-span-3 lg:p-14">
              <div class="space-y-5">
                <p class="text-sm font-medium text-teal-800 dark:text-teal-300">
                  Open to new opportunities
                </p>
                <h3 class="font-display text-4xl font-bold leading-[1.2] tracking-tight pb-[0.12em] sm:text-5xl text-[#111318] dark:text-white">
                  Let's build<br />something together.
                </h3>
                <p class="max-w-xl text-lg leading-relaxed text-[#5b6270] dark:text-white/65">
                  Software engineering, production troubleshooting, and web architecture and deployment. I'd love to hear about it.
                </p>
              </div>
              <div class="flex flex-col gap-4 sm:flex-row sm:items-center">
                <a
                  href="mailto:Gozieagu1@gmail.com"
                  class="group inline-flex items-center justify-center gap-2 rounded-xl px-7 py-3.5 text-sm font-semibold transition-all duration-300 bg-[#111318] text-white hover:bg-[#111318]/90 dark:bg-white dark:text-[#0b0d12] dark:hover:bg-white/90"
                  @click="quest.unlock('hello')"
                >
                  Say hello
                  <Icon icon="ph:arrow-right" class="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
                <span class="text-sm text-[#5b6270] dark:text-white/65">
                  Usually replies within a day
                </span>
              </div>
            </div>

            <div
              class="border-t p-4 sm:p-6 lg:col-span-2 lg:border-l lg:border-t-0 lg:p-8 border-black/5 bg-black/[0.02] dark:border-white/10 dark:bg-black/20"
            >
              <div class="flex h-full flex-col justify-center gap-1">
                <a
                  v-for="item in contactItems"
                  :key="item.label"
                  :href="item.href"
                  :target="item.external ? '_blank' : undefined"
                  :rel="item.external ? 'noopener noreferrer' : undefined"
                  class="group flex items-center gap-4 rounded-xl px-3 py-3.5 transition-colors duration-300 hover:bg-white dark:hover:bg-white/5"
                  @click="item.href.startsWith('mailto') && quest.unlock('hello')"
                >
                  <div class="min-w-0 flex-1">
                    <p class="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5b6270] dark:text-white/65">
                      {{ item.label }}
                    </p>
                    <p class="mt-1 truncate text-sm font-medium text-[#111318] dark:text-white/85">
                      {{ item.value }}
                    </p>
                  </div>
                  <Icon
                    v-if="item.external || item.href.startsWith('mailto') || item.href.startsWith('tel')"
                    icon="ph:arrow-up-right"
                    class="h-4 w-4 shrink-0 opacity-0 transition-all duration-300 group-hover:opacity-100 text-[#5b6270] dark:text-white/65"
                  />
                </a>
                <div class="flex items-center gap-4 rounded-xl px-3 py-3.5">
                  <div class="min-w-0 flex-1">
                    <p class="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5b6270] dark:text-white/65">
                      Location
                    </p>
                    <p class="mt-1 text-sm font-medium text-[#111318] dark:text-white/85">
                      Derby, England, UK
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        </div>
      </section>
    </main>

    <!-- Footer -->
    <footer class="relative z-10 border-t border-black/5 dark:border-white/10">
      <div class="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <div class="flex flex-col justify-between gap-12 md:flex-row md:items-start">
          <div class="max-w-sm space-y-4">
            <div class="flex items-center gap-3">
              <span
                class="font-display flex h-9 w-9 items-center justify-center rounded-xl text-sm font-bold bg-[#111318] text-white dark:bg-white dark:text-[#0b0d12]"
              >
                G
              </span>
              <span class="font-display text-sm font-semibold text-[#111318] dark:text-white">
                Franklin Agu
              </span>
            </div>
            <p class="text-sm leading-relaxed text-[#5b6270] dark:text-white/65">
              Software Engineer · web architecture and deployment.
            </p>
          </div>

          <div class="flex flex-wrap gap-14">
            <div class="space-y-4">
              <p class="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#5b6270] dark:text-white/65">
                Explore
              </p>
              <div class="flex flex-col gap-2.5 text-sm">
                <a href="#about" class="footer-link text-[#5b6270] hover:text-[#111318] dark:text-white/65 dark:hover:text-white">About</a>
                <a href="#projects" class="footer-link text-[#5b6270] hover:text-[#111318] dark:text-white/65 dark:hover:text-white">Projects</a>
                <a href="#arcade" class="footer-link text-[#5b6270] hover:text-[#111318] dark:text-white/65 dark:hover:text-white">Arcade</a>
                <a href="#contact" class="footer-link text-[#5b6270] hover:text-[#111318] dark:text-white/65 dark:hover:text-white">Contact</a>
              </div>
            </div>
            <div class="space-y-4">
              <p class="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#5b6270] dark:text-white/65">
                Connect
              </p>
              <div class="flex flex-col gap-2.5 text-sm">
                <a href="mailto:Gozieagu1@gmail.com" class="footer-link text-[#5b6270] hover:text-[#111318] dark:text-white/65 dark:hover:text-white">Email</a>
                <a href="https://www.linkedin.com/in/franklin-agu-85019b209/" target="_blank" rel="noopener noreferrer" class="footer-link text-[#5b6270] hover:text-[#111318] dark:text-white/65 dark:hover:text-white">LinkedIn</a>
                <a href="https://github.com/GozzAgu" target="_blank" rel="noopener noreferrer" class="footer-link text-[#5b6270] hover:text-[#111318] dark:text-white/65 dark:hover:text-white">GitHub</a>
              </div>
            </div>
          </div>
        </div>

        <div
          class="mt-12 flex flex-col items-start justify-between gap-3 border-t pt-6 text-xs sm:flex-row sm:items-center border-black/5 text-[#5b6270] dark:border-white/10 dark:text-white/65"
        >
          <p>© {{ new Date().getFullYear() }} Franklin Agu. All rights reserved.</p>
          <p>Built with Nuxt.js & Tailwind CSS</p>
        </div>
      </div>
    </footer>

    <Transition
      enter-active-class="transition-all duration-500 ease-out"
      enter-from-class="opacity-0 translate-y-3"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition-all duration-300 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 translate-y-3"
    >
      <button
        v-show="showScrollToTop"
        type="button"
        class="fixed bottom-7 right-7 z-50 rounded-xl border p-3.5 transition-colors duration-300 border-black/5 bg-white text-[#111318] hover:bg-black/[0.03] dark:border-white/10 dark:bg-[#13161d] dark:text-white dark:hover:bg-white/10"
        aria-label="Scroll to top"
        @click="scrollToTop"
      >
        <Icon icon="ph:arrow-up" class="h-5 w-5" />
      </button>
    </Transition>

    <ClientOnly>
      <QuestOverlay />
      <TerminalPalette v-model="terminalOpen" :commands="terminalCommands" />
      <ArcadeModal
        :model-value="activeGame === 'snake'"
        title="Packet Snake"
        subtitle="Route data packets. Don't crash the server."
        @update:model-value="activeGame = null"
      >
        <PacketSnake dark />
      </ArcadeModal>
      <ArcadeModal
        :model-value="activeGame === 'memory'"
        title="Stack Memory"
        subtitle="Match every pair in my tech stack."
        @update:model-value="activeGame = null"
      >
        <StackMemory />
      </ArcadeModal>
      <MatrixRain v-model="matrixOpen" />
    </ClientOnly>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount, nextTick } from "vue";
import { Icon } from "@iconify/vue";
import { downloadCvDocx } from "~/utils/generateCvDocx";
import { useQuest } from "~/composables/useQuest";
import { useScrollFx } from "~/composables/useScrollFx";
import HeroFolder from "~/components/HeroFolder.vue";
import BugHunt from "~/components/BugHunt.vue";
import QuestBadge from "~/components/QuestBadge.vue";
import QuestOverlay from "~/components/QuestOverlay.vue";
import TerminalPalette from "~/components/TerminalPalette.vue";
import ArcadeModal from "~/components/ArcadeModal.vue";
import MatrixRain from "~/components/MatrixRain.vue";
import PacketSnake from "~/components/games/PacketSnake.vue";
import StackMemory from "~/components/games/StackMemory.vue";

const cvExporting = ref(false);
const showScrollToTop = ref(false);
const navOpen = ref(false);
const revealReady = ref(false);
const terminalOpen = ref(false);
const bugsRemaining = ref(null);
const bugHunt = ref(null);
const heroSection = ref(null);
const projectRail = ref(null);
const activeGame = ref(null);
const matrixOpen = ref(false);
const logoSpinning = ref(false);

const quest = useQuest();
useScrollFx();

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Arcade", href: "#arcade" },
  { label: "Contact", href: "#contact" },
];

const skillGroups = [
  {
    title: "Platforms",
    color: "#38bdf8",
    items: "Vercel (Preview Deployments, Edge Functions), v0, Serverless, Agentic services",
  },
  {
    title: "Frameworks",
    color: "#4ade80",
    items: "Nuxt.js, Vue.js, TypeScript, Node.js, JavaScript, Tailwind CSS",
  },
  {
    title: "Support",
    color: "#fb7185",
    items: "Root cause analysis, Incident triage, Deployment troubleshooting, Zendesk, ClickUp",
  },
  {
    title: "Data and APIs",
    color: "#fbbf24",
    items: "SQL, REST APIs, JSON, Webhooks, Firebase, Docker, Git, Postman, Chrome DevTools",
  },
  {
    title: "Documentation",
    color: "#c084fc",
    items: "Technical writing, Runbooks, Knowledge bases, Developer education",
  },
];

const statement =
  "I trace problems through HTTP requests, auth headers, SQL and SSR hydration, then work with Product Engineering to fix them for good.".split(" ");

// Tools use their brand colour (lightened where the original is too dark to read here).
// Skills with no colour take the one from their group.
const SKILL_STYLES = {
  "Vercel (Preview Deployments, Edge Functions)": { icon: "simple-icons:vercel", color: "#ffffff" },
  v0: { icon: "simple-icons:v0", color: "#d4d4d8" },
  Serverless: { icon: "ph:cloud-fill" },
  "Agentic services": { icon: "ph:robot-fill", color: "#a78bfa" },
  "Nuxt.js": { icon: "simple-icons:nuxt", color: "#00dc82" },
  "Vue.js": { icon: "simple-icons:vuedotjs", color: "#42d392" },
  TypeScript: { icon: "simple-icons:typescript", color: "#4b9bff" },
  "Node.js": { icon: "simple-icons:nodedotjs", color: "#7cc95f" },
  JavaScript: { icon: "simple-icons:javascript", color: "#f7df1e" },
  "Tailwind CSS": { icon: "simple-icons:tailwindcss", color: "#22d3ee" },
  "Root cause analysis": { icon: "ph:magnifying-glass-bold" },
  "Incident triage": { icon: "ph:siren-fill", color: "#f87171" },
  "Deployment troubleshooting": { icon: "ph:wrench-fill", color: "#fb923c" },
  Zendesk: { icon: "simple-icons:zendesk", color: "#5fc7b8" },
  ClickUp: { icon: "simple-icons:clickup", color: "#9d8cff" },
  SQL: { icon: "ph:database-fill", color: "#60a5fa" },
  "REST APIs": { icon: "ph:plugs-connected-fill", color: "#34d399" },
  JSON: { icon: "ph:brackets-curly-bold" },
  Webhooks: { icon: "ph:webhooks-logo-fill", color: "#f472b6" },
  Firebase: { icon: "simple-icons:firebase", color: "#ffa000" },
  Docker: { icon: "simple-icons:docker", color: "#3ba7ff" },
  Git: { icon: "simple-icons:git", color: "#ff6a4d" },
  Postman: { icon: "simple-icons:postman", color: "#ff7f50" },
  "Chrome DevTools": { icon: "simple-icons:googlechrome", color: "#6ea8ff" },
  "Technical writing": { icon: "ph:pencil-line-fill" },
  Runbooks: { icon: "ph:book-open-text-fill", color: "#e879f9" },
  "Knowledge bases": { icon: "ph:books-fill", color: "#818cf8" },
  "Developer education": { icon: "ph:graduation-cap-fill", color: "#f0abfc" },
};

const skillStyle = (skill, group) => ({ icon: "ph:circle-fill", color: group.color, ...SKILL_STYLES[skill] });

// Splits on commas, except those inside brackets
const splitSkills = (items) => items.split(/,\s*(?![^(]*\))/);

const education = [
  {
    year: "2025",
    degree: "MSc Cybersecurity · Distinction",
    school: "University of Derby, UK",
  },
  {
    year: "2020",
    degree: "BSc Computer Information Systems",
    school: "Babcock University, Nigeria",
  },
];

const contactItems = [
  {
    label: "Email",
    value: "Gozieagu1@gmail.com",
    href: "mailto:Gozieagu1@gmail.com",
  },
  {
    label: "LinkedIn",
    value: "Franklin Agu",
    href: "https://www.linkedin.com/in/franklin-agu-85019b209/",
    external: true,
  },
  {
    label: "GitHub",
    value: "GozzAgu",
    href: "https://github.com/GozzAgu",
    external: true,
  },
  {
    label: "Phone",
    value: "+44 7551 116 916",
    href: "tel:+447551116916",
  },
];

const openTerminal = () => {
  navOpen.value = false;
  terminalOpen.value = true;
  quest.unlock("terminal");
};

const onBugsSpawn = (count) => {
  bugsRemaining.value = count;
};

const onBugSquash = (remaining) => {
  bugsRemaining.value = remaining;
  quest.unlock("first-bug");
};

const onBugsCleared = () => {
  quest.unlock("all-bugs");
  quest.celebrate();
};

const redeploy = () => bugHunt.value?.respawn();

const openGame = (id) => {
  navOpen.value = false;
  terminalOpen.value = false;
  activeGame.value = id;
};

const enterMatrix = () => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  terminalOpen.value = false;
  matrixOpen.value = true;
  quest.unlock("matrix");
  return true;
};

let logoClicks = 0;
let logoClickTimer = 0;
const onLogoClick = () => {
  scrollToTop();
  logoClicks++;
  clearTimeout(logoClickTimer);
  logoClickTimer = setTimeout(() => (logoClicks = 0), 1200);
  if (logoClicks < 5) return;
  logoClicks = 0;
  logoSpinning.value = true;
  setTimeout(() => (logoSpinning.value = false), 900);
  quest.unlock("persistent");
};

const huntBugs = () => {
  if (!bugsRemaining.value) redeploy();
  scrollToTop();
};

const arcadeGames = computed(() => {
  const snakeBest = quest.bestScores.value.snake;
  const memoryBest = quest.bestScores.value.memory;
  return [
    {
      id: "snake",
      title: "Packet Snake",
      description: "Route data packets across the network without crashing the server.",
      icon: "ph:graph-fill",
      stat: snakeBest ? `Best: ${snakeBest} packets` : "No high score yet",
      action: "Play",
      run: () => openGame("snake"),
    },
    {
      id: "memory",
      title: "Stack Memory",
      description: "Flip the cards and match every pair in my tech stack.",
      icon: "ph:cards-fill",
      stat: memoryBest ? `Best: ${memoryBest} moves` : "No record yet",
      action: "Play",
      run: () => openGame("memory"),
    },
    {
      id: "bugs",
      title: "Bug Hunt",
      description: "Bugs are loose in the hero section. Squash them before they ship.",
      icon: "ph:bug-beetle-fill",
      stat:
        bugsRemaining.value === null
          ? "Bugs incoming…"
          : bugsRemaining.value
            ? `${bugsRemaining.value} loose in production`
            : "All clear",
      action: bugsRemaining.value === 0 ? "Redeploy" : "Hunt",
      run: huntBugs,
    },
    {
      id: "terminal",
      title: "Terminal",
      description: "Explore this portfolio from the command line. There are secrets.",
      icon: "ph:terminal-window-fill",
      stat: "Press / anywhere",
      action: "Open",
      run: openTerminal,
    },
  ];
});

const FORTUNES = [
  "It works on my machine. Ship the machine.",
  "There are 10 kinds of people: those who read binary and those who don't.",
  "A good root cause analysis starts with 'have you tried turning it off and on again?'",
  "Weekends are for on-call rotations and side projects. Franklin does both.",
  "99 little bugs in the code. Patch one, deploy it around. 127 little bugs in the code.",
  "The best error message is the one that never shows up.",
  "Edge functions: because the cloud wasn't close enough.",
  "Always cache the HTTP response. Except when you shouldn't. Good luck.",
];

const HINTS = [
  "Old-school gamers know a certain code: ↑ ↑ ↓ ↓ ← → ← → B A",
  "Some people just keep clicking the logo. Persistence pays off.",
  "There's a command that shows you how deep the rabbit hole goes. Starts with 'm'.",
  "Recruiters with root access get special treatment: sudo …",
];

let glowFrame = 0;
const onHeroPointerMove = (e) => {
  if (e.pointerType !== "mouse" || glowFrame) return;
  const { clientX, clientY } = e;
  glowFrame = requestAnimationFrame(() => {
    glowFrame = 0;
    const el = heroSection.value;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--gx", `${clientX - rect.left}px`);
    el.style.setProperty("--gy", `${clientY - rect.top}px`);
  });
};

let canTilt = false;
const onCardMove = (e) => {
  if (!canTilt || e.pointerType !== "mouse") return;
  const el = e.currentTarget;
  const rect = el.getBoundingClientRect();
  const px = (e.clientX - rect.left) / rect.width;
  const py = (e.clientY - rect.top) / rect.height;
  el.style.setProperty("--mx", `${px * 100}%`);
  el.style.setProperty("--my", `${py * 100}%`);
  el.style.setProperty("--rx", `${(0.5 - py) * 7}deg`);
  el.style.setProperty("--ry", `${(px - 0.5) * 9}deg`);
};

const onCardLeave = (e) => {
  e.currentTarget.style.setProperty("--rx", "0deg");
  e.currentTarget.style.setProperty("--ry", "0deg");
};

/** Tabbing to a card that is off to the side scrolls the page until the card is in view. */
const onRailFocus = (e) => {
  const rail = projectRail.value;
  const track = rail?.closest(".rail-track");
  const card = e.target.closest("a");
  const travel = track ? track.offsetHeight - rail.parentElement.offsetHeight : 0;
  if (!card || travel < 80 || getComputedStyle(rail.parentElement).position !== "sticky") return;
  if (!card.matches(":focus-visible")) return;
  const index = [...rail.children].indexOf(card);
  const top = track.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top: top + (travel * index) / (rail.children.length - 1), behavior: "smooth" });
};

const openExternal = (url) => window.open(url, "_blank", "noopener,noreferrer");

const goTo = (id, label) => {
  scrollToSection(id);
  return { lines: [`Navigating to ${label}…`], kind: "success", close: true };
};

const terminalCommands = {
  whoami: {
    description: "Who is Franklin?",
    run: () => [
      "Franklin Agu",
      "Software Engineer · web architecture and deployment",
      "Six years across software engineering and technical support.",
      "Derby, England, UK",
    ],
  },
  about: { description: "Jump to About", run: () => goTo("about", "About") },
  experience: { description: "Jump to Experience", run: () => goTo("experience", "Experience") },
  projects: { description: "Jump to Projects", run: () => goTo("projects", "Projects") },
  contact: { description: "Jump to Contact", run: () => goTo("contact", "Contact") },
  jobs: {
    description: "List work history",
    run: () => experienceTabs.map((job) => `• ${job.label}  (${job.date})`),
  },
  skills: {
    description: "Print the tech stack",
    run: () => skillGroups.map((g) => `${g.title.padEnd(14)} ${g.items}`),
  },
  cv: {
    description: "Download the CV (Word)",
    run: async () => {
      await exportCvToWord();
      return { lines: ["CV downloaded. Check your downloads folder."], kind: "success" };
    },
  },
  email: {
    description: "Send Franklin an email",
    run: () => {
      quest.unlock("hello");
      window.location.href = "mailto:Gozieagu1@gmail.com";
      return { lines: ["Opening your mail app…"], kind: "success" };
    },
  },
  github: {
    description: "Open GitHub",
    run: () => {
      openExternal("https://github.com/GozzAgu");
      return "Opening github.com/GozzAgu…";
    },
  },
  linkedin: {
    description: "Open LinkedIn",
    run: () => {
      openExternal("https://www.linkedin.com/in/franklin-agu-85019b209/");
      return "Opening LinkedIn…";
    },
  },
  bugs: {
    description: "Check production for bugs",
    run: () =>
      bugsRemaining.value
        ? `${bugsRemaining.value} bug${bugsRemaining.value === 1 ? "" : "s"} loose in the hero. Try 'squash'.`
        : { lines: ["0 bugs. Production is healthy."], kind: "success" },
  },
  squash: {
    description: "Patch every bug in production",
    run: () => {
      const fixed = bugHunt.value?.squashAll() ?? 0;
      return fixed
        ? { lines: [`Patched ${fixed} bug${fixed === 1 ? "" : "s"}. Incident resolved.`], kind: "success" }
        : "Nothing to squash. Try 'deploy' to ship new bugs.";
    },
  },
  deploy: {
    description: "Ship a new release (and new bugs)",
    run: () => {
      redeploy();
      return ["Deploying to production…", "Build succeeded. Uh oh, new bugs spotted in the hero."];
    },
  },
  xp: {
    description: "Show your quest progress",
    run: () => [
      `Level ${quest.levelNumber.value} · ${quest.level.value.title}`,
      `${quest.xp.value} / ${quest.maxXp} XP · ${quest.unlocked.value.length} of ${quest.achievements.length} achievements`,
    ],
  },
  sudo: {
    description: "Run as superuser",
    hidden: true,
    run: (args) => {
      quest.unlock("sudo");
      const target = args.join(" ").toLowerCase();
      if (target === "hire-franklin" || target === "hire franklin") {
        setTimeout(() => {
          window.location.href = "mailto:Gozieagu1@gmail.com?subject=Let's%20work%20together";
        }, 900);
        return { lines: ["[sudo] password for recruiter: ********", "Permission granted. Opening a draft email…"], kind: "success" };
      }
      return { lines: ["franklin is not in the sudoers file. This incident will be reported.", "Hint: try 'sudo hire-franklin'."], kind: "error" };
    },
  },
  play: {
    description: "Play a game: snake, memory or bugs",
    run: (args) => {
      const game = (args[0] ?? "").toLowerCase();
      if (game === "snake" || game === "memory") {
        setTimeout(() => openGame(game), 350);
        return { lines: [`Launching ${game === "snake" ? "Packet Snake" : "Stack Memory"}…`], kind: "success" };
      }
      if (game === "bugs") {
        huntBugs();
        return { lines: ["Bugs are loose in the hero. Go get them."], kind: "success", close: true };
      }
      return ["Usage: play <game>", "  snake    Packet Snake", "  memory   Stack Memory", "  bugs     Bug Hunt"];
    },
  },
  arcade: { description: "Jump to the Arcade", run: () => goTo("arcade", "the Arcade") },
  fortune: {
    description: "Developer wisdom",
    run: () => FORTUNES[Math.floor(Math.random() * FORTUNES.length)],
  },
  coffee: {
    description: "Refuel",
    run: () => ["      ( (", "       ) )", "    ........", "    |      |]", "    \\      /", "     `----'", "Brewing… done. Productivity +10."],
  },
  matrix: {
    description: "Enter the Matrix",
    hidden: true,
    run: () =>
      enterMatrix()
        ? { lines: ["Follow the white rabbit…"], kind: "success" }
        : "Your system prefers reduced motion, so the Matrix will stay closed.",
  },
  hint: {
    description: "Get a hint",
    run: () => HINTS[Math.floor(Math.random() * HINTS.length)],
  },
};

const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
let konamiIndex = 0;

const isTyping = (target) =>
  target instanceof HTMLElement && (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName));

const onGlobalKeydown = (e) => {
  if (terminalOpen.value || activeGame.value || matrixOpen.value) return;
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    openTerminal();
    return;
  }
  if (isTyping(e.target)) return;
  if (e.key === "/") {
    e.preventDefault();
    openTerminal();
    return;
  }

  const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
  konamiIndex = key === KONAMI[konamiIndex] ? konamiIndex + 1 : key === KONAMI[0] ? 1 : 0;
  if (konamiIndex === KONAMI.length) {
    konamiIndex = 0;
    quest.unlock("konami");
    quest.celebrate();
  }
};

const observers = [];

const setupObservers = () => {
  const revealIo = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-visible");
        revealIo.unobserve(entry.target);
      }
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
  );
  document.querySelectorAll("[data-reveal]").forEach((el) => revealIo.observe(el));

  const sectionIo = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) quest.unlock(`seen-${entry.target.id}`);
      }
    },
    { rootMargin: "-45% 0px -45% 0px" },
  );
  ["about", "experience", "projects", "contact"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) sectionIo.observe(el);
  });

  observers.push(revealIo, sectionIo);
};

const scrollToTop = () => {
  navOpen.value = false;
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
};

const scrollToSection = (sectionId) => {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }
};

const handleScroll = () => {
  showScrollToTop.value = window.scrollY > 300;
};

const handleLayoutResize = () => {
  if (typeof window !== "undefined" && window.innerWidth >= 1024) {
    navOpen.value = false;
  }
  handleScroll();
};

const experienceTabs = [
  {
    label: "Support Engineer - Concentrix, England, UK",
    role: "Support Engineer",
    company: "Concentrix · England, UK",
    date: "March 2026 - Present",
    completed: false,
    timeline: [
      {
        title: "Complex Case Resolution",
        description:
          "Solve complex cases on multi-tenant web apps by tracing HTTP requests, auth headers and status codes.",
      },
      {
        title: "Root Cause Analysis",
        description:
          "Find root causes of recurring integration failures with Product Engineering to drive permanent fixes.",
      },
      {
        title: "SPA & SSR Diagnostics",
        description:
          "Diagnose state and data hydration edge cases in TypeScript SPA and SSR apps.",
      },
      {
        title: "SQL & Internal Tooling",
        description:
          "Write SQL queries and internal scripts to inspect data and speed up the team.",
      },
      {
        title: "Runbooks & Knowledge Base",
        description:
          "Create runbooks and knowledge base articles that support enterprise escalations.",
      },
    ],
  },
  {
    label: "Support Engineer (Part Time) - EE (BT Group), England, UK",
    role: "Support Engineer",
    company: "EE (BT Group) · England, UK · Part time",
    date: "April 2025 - March 2026",
    completed: true,
    timeline: [
      {
        title: "Clear Technical Communication",
        description:
          "Explained technical behaviour and network configuration clearly to non-technical customers.",
      },
      {
        title: "Mentoring",
        description:
          "Mentored teammates in a high-volume environment while resolving frontline issues quickly.",
      },
      {
        title: "Diagnostic Workflows",
        description:
          "Wrote diagnostic workflows and incident guides that sped up triage across teams.",
      },
    ],
  },
  {
    label: "Software Engineer (Web and APIs) - CypherCrescent Ltd, Remote",
    role: "Software Engineer",
    company: "CypherCrescent Ltd · Remote · Web and APIs",
    date: "2020 - 2025",
    completed: true,
    timeline: [
      {
        title: "Production SPAs & REST Backends",
        description:
          "Built, debugged and deployed production SPAs and REST backends in JavaScript and TypeScript.",
      },
      {
        title: "Typed Component Interfaces",
        description:
          "Built typed, component-driven interfaces with solid state management.",
      },
      {
        title: "Performance Tuning",
        description:
          "Fixed performance bottlenecks by inspecting payloads and tuning HTTP caching.",
      },
      {
        title: "Requirements to Specs",
        description:
          "Turned business requirements and bug reports into clear specs within Agile teams.",
      },
    ],
  },
  {
    label: "Software Engineer (Web and APIs) - Famous Parking (Remote, USA)",
    role: "Software Engineer",
    company: "Famous Parking · Remote, USA · Web and APIs",
    date: "2023 - 2024",
    completed: true,
    timeline: [
      {
        title: "Transactional Systems",
        description:
          "Built and supported systems handling sensitive transactional and user data with security best practices.",
      },
      {
        title: "Payment API Integrations",
        description:
          "Integrated and debugged third-party APIs for secure payments and real-time data processing.",
      },
      {
        title: "Testing & Risk Mitigation",
        description:
          "Ran regression testing and documented test cases to reduce operational and security risks.",
      },
      {
        title: "Requirements to Specs",
        description:
          "Translated business requirements into clear, maintainable software implementations.",
      },
    ],
  },
];

const storvv = {
  name: "Storvv",
  summary:
    "A point of sale and inventory platform that lets shops run stock, sales and customer debts from one screen.",
  image: "/projects/storvv.webp",
  imageAlt: "Storvv homepage with a preview of the shop dashboard",
  url: "https://www.storvv.com",
  host: "storvv.com",
  story: [
    {
      title: "The problem",
      text: "Shops often track stock, part payments and debts across notebooks and spreadsheets, so it's hard to know what sold, what's left and who still owes.",
    },
    {
      title: "What I built",
      text: "A multi-tenant SaaS app in Vue 3, Nuxt and TypeScript: items tracked by IMEI or serial, stock shared across branches, staff roles, and sales that save offline and sync later.",
    },
    {
      title: "Where it is now",
      text: "Live, with free sign-up and a public demo. It ships continuously on Vercel with edge routing, custom domains and automated logging.",
    },
  ],
};

const projects = [
  {
    name: "SmartPhoneHub",
    image: "/projects/smartphonehub.webp",
    tag: "Retail ecommerce",
    icon: "ph:storefront",
    description:
      "Ecommerce experience for phones, laptops, wearables, and accessories, with shop by category, trade-in, support, and store info in a polished, responsive layout.",
    url: "https://sph-ng.com/",
    host: "sph-ng.com",
  },
  {
    name: "Secret Santa Generator",
    image: "/projects/secret-santa.webp",
    tag: "Interactive tool",
    icon: "ph:gift",
    description:
      "Gift exchange generator that randomly pairs participants while ensuring no one gets themselves, with participant management, notifications, and wishlists.",
    url: "https://secret-santa-virid.vercel.app/auth",
    host: "secret-santa-virid.vercel.app",
  },
  {
    name: "Password Entropy Calculator",
    image: "/projects/password-entropy.webp",
    tag: "Security utility",
    icon: "ph:shield-chevron",
    description:
      "Password strength analysis with entropy scoring, presented through a clean, modern web UI.",
    url: "https://password-entropy-six.vercel.app/",
    host: "password-entropy-six.vercel.app",
  },
  {
    name: "KUO Company Website",
    image: "/projects/kuo.webp",
    tag: "Corporate site",
    icon: "ph:building-office",
    description:
      "Corporate website for KUO Smart Solutions showcasing services, team expertise, and client testimonials with optimised performance and SEO.",
    url: "https://www.kuosmartsolution.com/",
    host: "kuosmartsolution.com",
  },
  {
    name: "Visioni and Strauss",
    image: "/projects/visioni-strauss.webp",
    tag: "Corporate site",
    icon: "ph:building-office",
    description:
      "Clean, professional corporate site presenting services, team, and testimonials with an SEO-focused structure.",
    url: "https://www.visioniandstrauss.com/",
    host: "visioniandstrauss.com",
  },
  {
    name: "T30 Energies",
    image: "/projects/t30.webp",
    tag: "Energy company site",
    icon: "ph:lightning",
    description:
      "Energy company website with dynamic content, interactive service portfolios, and a mobile-first responsive design.",
    url: "https://www.t30energies.com/",
    host: "t30energies.com",
  },
];

const folderImages = ["/projects/kuo.webp", "/projects/smartphonehub.webp", storvv.image];

const exportCvToWord = async () => {
  if (import.meta.server) return;
  try {
    cvExporting.value = true;
    await downloadCvDocx(experienceTabs);
    quest.unlock("cv");
  } catch (err) {
    console.error("CV export failed:", err);
  } finally {
    cvExporting.value = false;
  }
};

onMounted(() => {
  window.addEventListener("scroll", handleScroll);
  window.addEventListener("resize", handleLayoutResize);
  window.addEventListener("keydown", onGlobalKeydown);

  quest.load();
  canTilt =
    window.matchMedia("(hover: hover) and (pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  revealReady.value = true;

  nextTick(() => {
    handleScroll();
    setupObservers();
  });
});

onBeforeUnmount(() => {
  window.removeEventListener("scroll", handleScroll);
  window.removeEventListener("resize", handleLayoutResize);
  window.removeEventListener("keydown", onGlobalKeydown);
  observers.forEach((io) => io.disconnect());
});
</script>

<style scoped>
.bg-paper {
  background: var(--paper);
}

.atmosphere-mesh {
  background: radial-gradient(circle, rgba(15, 118, 110, 0.16), transparent 68%);
  animation: drift 18s ease-in-out infinite;
}

.atmosphere-mesh-secondary {
  background: radial-gradient(circle, rgba(17, 19, 24, 0.08), transparent 70%);
  animation: drift 22s ease-in-out infinite reverse;
}

.dark .atmosphere-mesh {
  background: radial-gradient(circle, rgba(56, 148, 226, 0.12), transparent 68%);
}

.dark .atmosphere-mesh-secondary {
  background: radial-gradient(circle, rgba(255, 255, 255, 0.04), transparent 70%);
}

.noise-overlay {
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  background-size: 180px;
}

.section-kicker {
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: #0f766e;
}

.dark .section-kicker {
  color: rgba(45, 212, 191, 0.85);
}

.hero-title {
  --size: clamp(4.3rem, min(20.5vw, 19svh), 10.5rem);
  font-size: var(--size);
  letter-spacing: -0.045em;
}

.hero-line {
  display: block;
  width: fit-content;
  padding: 0 0.1em 0.14em 0;
  margin-bottom: -0.14em;
  font-weight: 300;
  line-height: 1.15;
  letter-spacing: -0.03em;
  color: transparent;
  background: linear-gradient(90deg, #4b515d, #7d8491);
  -webkit-background-clip: text;
  background-clip: text;
}

.hero-line-1 {
  font-size: 0.24em;
}

.hero-line-2 {
  font-size: 0.36em;
}

.hero-word {
  display: block;
  margin-left: -0.045em;
  font-weight: 800;
  line-height: 1.02;
  letter-spacing: -0.015em;
  white-space: nowrap;
}

/* The padding keeps the gradient behind glyph edges that the tight tracking would cut off */
.hero-metal {
  display: inline-block;
  padding-right: 0.06em;
  margin-right: -0.06em;
  color: transparent;
  background: linear-gradient(175deg, #6b727f 12%, #2a2e37 50%, #0d0f13 88%);
  -webkit-background-clip: text;
  background-clip: text;
}

.dark .hero-line {
  background-image: linear-gradient(90deg, #a3a7af, #6f747e);
}

.dark .hero-metal {
  background-image: linear-gradient(175deg, #7c818b 12%, #d9dce1 55%, #fff 88%);
}

.hero-o {
  position: relative;
  display: inline-block;
}

.hero-medal {
  position: absolute;
  left: 50%;
  top: 59%;
  display: grid;
  width: 0.4em;
  height: 0.4em;
  place-items: center;
  translate: -50% -50%;
  border-radius: 50%;
  color: #7a4300;
  background: radial-gradient(circle at 32% 26%, #fff3b0, #fbbf24 42%, #c26a05);
  box-shadow:
    inset 0 0 0 0.022em #fcd34d,
    inset 0 0 0 0.036em rgba(146, 64, 14, 0.45),
    0 0.03em 0.08em rgba(0, 0, 0, 0.4);
}

.hero-medal svg {
  width: 0.21em;
  height: 0.21em;
}

/* Light rising from the bottom edge. The height is capped so tall sections keep the same horizon. */
.glow-panel {
  isolation: isolate;
  overflow: hidden;
  border-radius: 2.5rem;
  background: #06080c;
}

.glow-panel::before,
.glow-panel::after {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: auto 0 0;
  z-index: -1;
  height: min(100%, 56rem);
}

.glow-panel::before {
  background:
    radial-gradient(46% 20% at 50% 102%, rgba(236, 248, 255, 0.95), rgba(140, 205, 255, 0.7) 38%, transparent),
    radial-gradient(80% 42% at 50% 104%, rgba(56, 148, 226, 0.85), rgba(30, 104, 176, 0.45) 52%, transparent),
    radial-gradient(130% 82% at 50% 108%, rgba(22, 84, 146, 0.75), rgba(12, 48, 88, 0.4) 55%, transparent);
  animation: glow-breathe 9s ease-in-out infinite;
}

/* Grain keeps the wide gradient from showing bands */
.glow-panel::after {
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
  background-size: 180px;
  mix-blend-mode: overlay;
  opacity: 0.4;
}

@media (max-width: 639px) {
  .glow-panel {
    border-radius: 1.75rem;
  }

  .glow-panel::before,
  .glow-panel::after {
    height: min(100%, 34rem);
  }

  .glow-panel::before {
    background:
      radial-gradient(75% 17% at 50% 102%, rgba(236, 248, 255, 0.95), rgba(140, 205, 255, 0.7) 38%, transparent),
      radial-gradient(130% 42% at 50% 104%, rgba(56, 148, 226, 0.8), rgba(30, 104, 176, 0.4) 52%, transparent),
      radial-gradient(200% 85% at 50% 108%, rgba(22, 84, 146, 0.7), rgba(12, 48, 88, 0.35) 55%, transparent);
  }
}

@keyframes glow-breathe {
  50% {
    opacity: 0.82;
  }
}

.hero-copy {
  animation: rise 1s cubic-bezier(0.16, 1, 0.3, 1) backwards;
}

.hero-panel {
  animation: rise 1.15s cubic-bezier(0.16, 1, 0.3, 1) 0.12s backwards;
}

.nav-link,
.footer-link {
  transition: color 0.3s ease;
}

.kbd {
  display: inline-block;
  min-width: 1.4rem;
  border-width: 1px;
  border-radius: 0.4rem;
  padding: 0 0.35rem;
  text-align: center;
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 0.75rem;
}

.hero-glow {
  background: radial-gradient(
    520px circle at var(--gx, 30%) var(--gy, 40%),
    rgba(20, 184, 166, 0.1),
    transparent 65%
  );
  opacity: 0;
  transition: opacity 0.6s ease;
}

.hero:hover .hero-glow {
  opacity: 1;
}

.dark .hero-glow {
  background: radial-gradient(
    520px circle at var(--gx, 30%) var(--gy, 40%),
    rgba(96, 178, 245, 0.12),
    transparent 65%
  );
}

.reveal-ready [data-reveal] {
  opacity: 0;
  translate: 0 28px;
  transition:
    opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1),
    translate 0.8s cubic-bezier(0.16, 1, 0.3, 1);
  transition-delay: var(--reveal-delay, 0ms);
}

.reveal-ready [data-reveal].is-visible {
  opacity: 1;
  translate: 0 0;
}

.logo-mark.is-spinning {
  animation: logo-spin 0.9s cubic-bezier(0.34, 1.56, 0.64, 1);
}

@keyframes logo-spin {
  0% {
    transform: rotate(0deg) scale(1);
  }
  50% {
    transform: rotate(360deg) scale(1.25);
  }
  100% {
    transform: rotate(720deg) scale(1);
  }
}

.skill {
  color: color-mix(in srgb, var(--c) 45%, #fff);
  background: color-mix(in srgb, var(--c) 14%, transparent);
  border-color: color-mix(in srgb, var(--c) 38%, transparent);
  transition: background-color 0.25s ease, box-shadow 0.25s ease, translate 0.25s ease;
}

.skill-icon {
  color: var(--c);
}

.skill:hover {
  background: color-mix(in srgb, var(--c) 26%, transparent);
  box-shadow: 0 6px 24px -6px color-mix(in srgb, var(--c) 60%, transparent);
  translate: 0 -2px;
}

.scroll-bar {
  position: absolute;
  inset: 0 0 auto;
  z-index: 1;
  height: 2px;
  background: linear-gradient(90deg, #1e68b0, #8ccdff 70%, #fff);
  transform: scaleX(0);
  transform-origin: 0 50%;
}

/* Scroll effects. useScrollFx sets --p, --g and --v; the fallbacks are the finished state. */
.word {
  opacity: clamp(0.14, var(--p, 1) * (var(--n) + 4) - var(--i), 1);
}

/* The 3D swing reaches past the page edge. clip, unlike hidden, keeps sticky working. */
.portfolio {
  overflow-x: clip;
}

.swing-stage {
  perspective: 1500px;
}

.swing {
  transform: rotateX(calc((1 - var(--p, 1)) * 42deg)) scale(calc(0.8 + var(--p, 1) * 0.2));
  transform-origin: 50% 0;
}

.panel-open {
  clip-path: inset(0 calc((1 - var(--p, 1)) * max(1rem, (100vw - 72rem) / 2 + 1rem)) round 2.5rem);
}

.panel-open::before {
  scale: 1 calc(0.25 + var(--g, 1) * 0.75);
  transform-origin: 50% 100%;
}

/* Arcade cards start as one deck and are dealt out, each a little after the last.
   --col and --row are the distance back to the deck, in cards. */
.deal > * {
  --q: clamp(0, var(--p, 1) * 1.4 - var(--i) * 0.12, 1);
  --away: calc(1 - var(--q));
  --col: 0;
  --row: calc(var(--i) * -1);
  translate:
    calc(var(--away) * var(--col) * (100% + 1rem))
    calc(var(--away) * (var(--row) * (100% + 1rem) + 3rem));
  rotate: calc(var(--away) * (var(--i) - 1.5) * 5deg);
  opacity: min(1, var(--p, 1) * 5);
  background-color: #111419;
  transition: transform 0.25s ease-out, background-color 0.3s ease, border-color 0.3s ease;
}

.deal > *:hover {
  background-color: #171b22;
}

@media (min-width: 640px) {
  .deal > * {
    --col: 0.5;
    --row: 0;
  }

  .deal > :nth-child(even) {
    --col: -0.5;
  }

  .deal > :nth-child(n + 3) {
    --row: -1;
  }
}

@media (min-width: 1024px) {
  .deal > :nth-child(n) {
    --col: calc(1.5 - var(--i));
    --row: 0;
  }
}

.rail-title,
.rail-line {
  display: none;
}

/* Pinned scenes: desktop, plus phones and tablets held upright.
   Orientation rather than height, because a phone's height changes as its toolbar hides. */
@media (min-width: 1024px) and (min-height: 760px) and (prefers-reduced-motion: no-preference),
  (max-width: 1023px) and (orientation: portrait) and (prefers-reduced-motion: no-preference) {
  .hero-track .hero {
    position: sticky;
    top: 0;
  }

  .hero-track .hero-line-1 {
    translate: calc(var(--p, 0) * -70vw) 0;
    opacity: calc(1 - var(--p, 0) * 4);
  }

  .hero-track .hero-line-2 {
    translate: calc(var(--p, 0) * 80vw) 0;
    opacity: calc(1 - var(--p, 0) * 4);
  }

  .hero-track .hero-word {
    translate: 0 calc(var(--p, 0) * -46svh);
    scale: calc(1 + var(--p, 0) * 0.5);
    opacity: calc(1.5 - var(--p, 0) * 2.2);
  }

  .rail-track {
    --card: 27rem;
    --gap: 1.75rem;
    --edge: max(2rem, calc((100vw - 72rem) / 2 + 2rem));
    --travel: max(0px, calc(var(--cards) * var(--card) + (var(--cards) - 1) * var(--gap) + 2 * var(--edge) - 100vw));
    height: calc(100svh + var(--travel));
  }

  .rail-stage {
    position: sticky;
    top: 0;
    display: flex;
    height: 100svh;
    max-width: none;
    flex-direction: column;
    justify-content: center;
    overflow: clip;
    padding-top: 9rem;
  }

  .rail-title {
    display: block;
    position: absolute;
    top: 5.5rem;
    left: 0;
    font-size: min(11vw, 20svh);
    font-weight: 800;
    line-height: 1;
    white-space: nowrap;
    color: transparent;
    background: linear-gradient(180deg, rgba(140, 205, 255, 0.5), rgba(30, 104, 176, 0.08) 85%);
    -webkit-background-clip: text;
    background-clip: text;
    translate: calc(50vw - var(--p, 0) * 48vw) 0;
  }

  .rail-stage .project-rail {
    display: flex;
    width: max-content;
    gap: var(--gap);
    overflow: visible;
    padding: 0 var(--edge);
    transform: translate3d(calc(var(--p, 0) * var(--travel) * -1), 0, 0) skewX(calc(var(--v, 0) * -7deg));
  }

  .rail-stage .project-rail > * {
    width: var(--card);
    background: rgba(13, 17, 24, 0.86);
  }

  /* The sideways motion is the entrance here, so skip the fade */
  .rail-stage .project-rail > [data-reveal] {
    opacity: 1;
    translate: none;
  }

  .rail-line {
    display: block;
    position: relative;
    width: min(72rem - 4rem, 100vw - 4rem);
    height: 2px;
    margin: 2.5rem auto 0;
    background: linear-gradient(90deg, #8ccdff, #8ccdff) 0 0 / calc(var(--p, 0) * 100%) 100% no-repeat rgba(255, 255, 255, 0.1);
  }
}

@media (min-width: 1024px) and (min-height: 760px) and (prefers-reduced-motion: no-preference) {
  .hero-track {
    height: 210svh;
  }

  .hero-track .hero::before {
    scale: 1 calc(1 + var(--p, 0) * 0.45);
    transform-origin: 50% 100%;
  }

  .hero-track .hero-copy {
    translate: calc(var(--p, 0) * -40vw) 0;
    opacity: calc(1 - var(--p, 0) * 2.6);
  }

  .hero-track .hero-panel {
    translate: calc(var(--p, 0) * 40vw) 0;
    opacity: calc(1 - var(--p, 0) * 2.6);
  }

  .hero-track .hero-bugs {
    opacity: calc(1 - var(--p, 0) * 5);
  }
}

@media (max-width: 1023px) and (orientation: portrait) and (prefers-reduced-motion: no-preference) {
  /* Extra distance for the hero to stay pinned; its text then scrolls up as usual */
  .hero-track::after {
    content: "";
    display: block;
    height: 80svh;
  }

  .rail-track {
    --card: min(78vw, 24rem);
    --gap: 1rem;
    --edge: max(1.25rem, calc((100vw - 78vw) / 2 - 1rem));
  }

  .rail-stage {
    padding-top: 6rem;
  }

  .rail-title {
    top: 5.25rem;
    font-size: min(21vw, 13svh);
    translate: calc(40vw - var(--p, 0) * 90vw) 0;
  }

  .rail-line {
    width: calc(100vw - 2.5rem);
    margin-top: 1.5rem;
  }
}

/* No room above the cards on short phones */
@media (max-width: 1023px) and (max-height: 640px) {
  .rail-title {
    visibility: hidden;
  }
}

.project-rail {
  scrollbar-width: none;
}

.project-rail::-webkit-scrollbar {
  display: none;
}

.arcade-icon {
  transition: transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
}

.tilt-card:hover .arcade-icon {
  transform: translateY(-4px) rotate(-8deg) scale(1.08);
}

.job summary {
  list-style: none;
}

.job summary::-webkit-details-marker {
  display: none;
}

/* Browsers without ::details-content simply open the row without the animation */
.job {
  interpolate-size: allow-keywords;
}

.job::details-content {
  height: 0;
  overflow: clip;
  transition: height 0.35s cubic-bezier(0.16, 1, 0.3, 1), content-visibility 0.35s allow-discrete;
}

.job[open]::details-content {
  height: auto;
}

.tilt-card {
  transform: perspective(900px) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
}

.tilt-card,
.reveal-ready .tilt-card[data-reveal] {
  transition:
    transform 0.25s ease-out,
    background-color 0.3s ease,
    border-color 0.3s ease,
    opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1),
    translate 0.8s cubic-bezier(0.16, 1, 0.3, 1);
  transition-delay: 0ms, 0ms, 0ms, var(--reveal-delay, 0ms), var(--reveal-delay, 0ms);
}

.tilt-card > * {
  position: relative;
}

.tilt-card::before {
  content: "";
  pointer-events: none;
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: radial-gradient(
    360px circle at var(--mx, 50%) var(--my, 50%),
    rgba(20, 184, 166, 0.12),
    transparent 60%
  );
  opacity: 0;
  transition: opacity 0.3s ease;
}

.tilt-card:hover::before {
  opacity: 1;
}

@media (prefers-reduced-motion: reduce) {
  .reveal-ready [data-reveal] {
    opacity: 1;
    translate: none;
    transition: none;
  }

  .tilt-card {
    transform: none;
  }
}

/* Opacity-only: transforms create a layer that clips Syne/DM Sans descenders */
@keyframes rise {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes drift {
  0%,
  100% {
    transform: translate3d(-50%, 0, 0) scale(1);
  }
  50% {
    transform: translate3d(-46%, 4%, 0) scale(1.08);
  }
}

@media (prefers-reduced-motion: reduce) {
  .hero-copy,
  .hero-panel,
  .atmosphere-mesh,
  .atmosphere-mesh-secondary {
    animation: none;
  }
}
</style>
