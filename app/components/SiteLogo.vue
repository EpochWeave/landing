<script setup lang="ts">
import { site } from '~/utils/site'
</script>

<template>
  <!-- The logo's slate strokes follow the text colour, so the mark reads on light and dark grounds. -->
  <a class="nav__logo" href="/" :aria-label="`${site.name} home`">
    <svg viewBox="470 342 986 750" width="32" height="24" aria-hidden="true">
      <path class="logo-sun" d="M470 1092V545C470 430 555 342 675 342h443l-113 114c-30 30-65 47-110 47H700c-35 0-59 19-59 57v65h244c20 0 37 3 43 12L823 757c-18 12-38 17-63 17h-70c-20 0-35 3-49 9v309z" />
      <path class="logo-slate" d="M643 934h152c45 0 80-22 112-55l100 100c-57 66-117 113-197 113H643zM928 637l297 293c10 10 24 8 24-10V740c0-40 13-70 41-98l105-104v367c0 110-75 187-165 187-50 0-90-17-125-52L823 757c32-30 72-67 105-120zM1456 342l-397 384-47-46c-32-32-32-85 3-125l155-155c35-38 75-58 130-58z" />
    </svg>
    {{ site.name }}
  </a>
</template>
