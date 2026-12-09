<script setup lang="ts">
import { UserRound } from "lucide-vue-next";
</script>

<template>
  <button
    type="button"
    class="flex size-10 items-center justify-center rounded-full border border-border bg-surface text-text-secondary transition-all duration-200 hover:border-primary hover:text-primary cursor-pointer"
    aria-label="User"
    title="Profile"
  >
    <UserRound :size="19" class="transition-transform duration-300" />
  </button>
</template>