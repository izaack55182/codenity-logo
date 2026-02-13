<template>
  <svg 
    :class="className"
    :style="sizeStyle"
    viewBox="0 0 80 80" 
    xmlns="http://www.w3.org/2000/svg" 
    fill="none"
  >
    <path 
      d="M 60 20 L 30 50" 
      stroke="currentColor" 
      stroke-width="6" 
      stroke-linecap="round" 
      opacity="1"
    />
    <path 
      d="M 50 50 L 20 80" 
      stroke="currentColor" 
      stroke-width="6" 
      stroke-linecap="round" 
      opacity="0.6"
    />
    <path 
      d="M 50 40 L 40 50" 
      stroke="currentColor" 
      stroke-width="4" 
      stroke-linecap="round" 
      opacity="0.4"
    />
  </svg>
</template>

<script setup lang="ts">
import { computed } from 'vue';

interface Props {
  className?: string;
  size?: number;
}

const props = withDefaults(defineProps<Props>(), {
  className: 'w-16 h-16'
});

const sizeStyle = computed(() => {
  if (props.size) {
    return {
      width: `${props.size}px`,
      height: `${props.size}px`
    };
  }
  return undefined;
});
</script>
