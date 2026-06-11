<script setup lang="ts">
withDefaults(
  defineProps<{
    size?: 'sm' | 'md' | 'lg' | 'xl'
    orientation?: 'horizontal' | 'stacked'
    tone?: 'light' | 'dark'
  }>(),
  {
    size: 'md',
    orientation: 'horizontal',
    tone: 'light',
  }
)

const markPx = {
  sm: 24,
  md: 32,
  lg: 56,
  xl: 92,
}

const wordmarkClass = {
  sm: 'text-base',
  md: 'text-lg',
  lg: 'text-3xl',
  xl: 'text-5xl',
}
</script>

<template>
  <div
    class="inline-flex items-center"
    :class="orientation === 'stacked' ? 'flex-col gap-4' : 'gap-2.5'"
  >
    <LogoMark :size="markPx[size]" />
    <span
      class="font-extrabold tracking-tight"
      :class="[wordmarkClass[size], tone === 'dark' ? 'text-white' : 'text-brand-400']"
      style="letter-spacing: -0.02em;"
    >
      eKstra
    </span>
  </div>
</template>
