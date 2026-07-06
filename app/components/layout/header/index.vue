<template>
  <header class="header" />
</template>

<script lang="ts" setup>
withDefaults(defineProps<{}>(), {});
</script>

<style lang="scss" scoped>
.header {
  display: flex;
  height: 100px;
  width: 100%;
  background-color: blue;
}
</style>
