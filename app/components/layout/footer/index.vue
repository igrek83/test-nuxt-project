<template>
  <footer class="footer" />
</template>

<script lang="ts" setup>
withDefaults(defineProps<{}>(), {});
</script>

<style lang="scss" scoped>
.footer {
  display: flex;
  height: 100px;
  width: 100%;
  background-color: red;
}
</style>
