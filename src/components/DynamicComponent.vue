<template>
  <div class="dynamic-component">
    <component :is="component" v-bind="props" />
  </div>
</template>

<script setup lang="ts">
import { defineProps } from 'vue'

const props = defineProps({
  component: {
    type: Object,
    required: true
  },
  props: {
    type: Object,
    default: () => ({})
  }
})
</script>

<style scoped>
.dynamic-component {
  width: 100%;
  height: 100%;
}
</style>