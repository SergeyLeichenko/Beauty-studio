<script setup lang="ts">
withDefaults(
  defineProps<{
    id?: string;
    label?: string;
    modelValue: string;
    placeholder?: string;
    rows?: number;
    maxlength?: number;
    error?: string;
    disabled?: boolean;
  }>(),
  {
    placeholder: "",
    rows: 4,
    maxlength: 500,
    error: "",
    disabled: false,
  },
);

const emit = defineEmits<{
  "update:modelValue": [value: string];
}>();

const { t } = useI18n();

const handleInput = (event: Event) => {
  const target = event.target as HTMLTextAreaElement;
  emit("update:modelValue", target.value);
};
</script>

<template>
  <div>
    <label
      v-if="label"
      :for="id"
      class="mb-2 block text-sm font-medium text-text"
    >
      {{ t(label) }}
    </label>

    <textarea
      :id="id"
      :value="modelValue"
      :rows="rows"
      :maxlength="maxlength"
      :placeholder="placeholder ? t(placeholder) : ''"
      :disabled="disabled"
      class="w-full resize-none rounded-xl border border-border bg-background px-3 py-3 text-sm text-text outline-none transition-colors placeholder:text-muted focus:border-primary disabled:cursor-not-allowed disabled:opacity-60"
      :class="{ 'border-error': error }"
      @input="handleInput"
    />

    <p v-if="error" class="mt-1.5 text-xs text-error">
      {{ error }}
    </p>
  </div>
</template>
