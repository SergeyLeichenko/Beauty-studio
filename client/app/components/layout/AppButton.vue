<script setup lang="ts">
import { ArrowUpRight } from "lucide-vue-next";

const { t } = useI18n();
const localePath = useLocalePath();

const props = withDefaults(
  defineProps<{
    name: string;
    link?: string;
    rounded?: string;
    customClass?: string;
    hidden?: string;
    textColor?: string;
  }>(),
  {
    link: "/",
    rounded: "rounded-none",
    customClass: "",
    hidden: "",
    textColor: "text-white",
  },
);

const emit = defineEmits<{
  (e: "action"): void;
}>();

const buttonClasses = computed(() => [
  "items-center gap-3 bg-primary px-6 py-3 text-sm font-medium transition-colors hover:bg-primary-dark",
  props.rounded,
  props.customClass,
  props.hidden,
  props.textColor,
]);

// Methods
function action() {
  emit("action");
}
</script>

<template>
  <NuxtLink :to="localePath(link)" :class="buttonClasses" @click="action">
    {{ t(name) }}
    <ArrowUpRight :size="18" />
  </NuxtLink>
</template>
