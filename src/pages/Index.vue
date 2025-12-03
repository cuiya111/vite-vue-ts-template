<template>
  
  Index Page
  
</template>

<script lang="ts" setup>
import { useRoute } from 'vue-router';

console.log(useRoute().meta.age);
</script>

<route>
{
  meta: {
    age: 18
  }
}
</route>