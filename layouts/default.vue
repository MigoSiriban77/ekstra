<script setup lang="ts"></script>

<template>
  <div class="flex min-h-screen bg-canvas">
    <SideBar />
    <div class="flex min-h-screen flex-1 flex-col">
      <TopBar />
      <main class="mx-auto w-full max-w-[1280px] px-6 py-8 lg:px-10 lg:py-10">
        <slot />
      </main>
    </div>
  </div>
</template>
