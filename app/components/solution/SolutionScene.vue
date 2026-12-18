<script setup lang="ts">
// The frame around an app recording. public/js/scenes.js plays it; without it the finished screen shows.
// In the markup: [data-off] fades in, [data-gone] takes no space until shown, [data-temp] only shows during play.
defineProps<{ name: string, label: string }>()
</script>

<template>
  <div class="scene" :data-scene="name">
    <div class="scene__view" role="img" :aria-label="label">
      <div class="scene__app" aria-hidden="true"><slot /></div>
    </div>
    <button type="button" class="scene__toggle" hidden>
      <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path class="is-pause" d="M4.500 3h2.500v10H4.500zM9 3h2.500v10H9z" /><path class="is-play" d="M5 2.800v10.400L13 8z" /></svg><span>Pause</span>
    </button>
  </div>
</template>
