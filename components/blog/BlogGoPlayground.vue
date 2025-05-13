<template>
  <pre>{{ data }}</pre>
</template>

<script setup lang="ts">
const { data } = await useFetch('https://go.dev/play/p/duRF5gXJEP.go');
</script>
