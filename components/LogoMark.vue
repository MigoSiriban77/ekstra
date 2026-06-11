<script setup lang="ts">
withDefaults(
  defineProps<{
    size?: number | string
    alt?: string
  }>(),
  {
    size: 32,
    alt: 'eKstra',
  }
)

const src = '/ekstra-mark.png'
</script>

<template>
  <img
    :src="src"
    :alt="alt"
    :width="size"
    :height="size"
    class="block shrink-0 select-none"
    draggable="false"
  />
</template>
