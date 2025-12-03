<template>
  Home page
  <p>Counter: {{ counterStore.count }}</p>
  <el-button @click="counterStore.increment()">点击递增</el-button><br /><br />
  
  <p>num: {{ num}}</p>
  <n-button @click="inc">按钮</n-button>
</template>

<script lang="ts" setup>
import { useCounterStore } from '../stores/counter'
const counterStore = useCounterStore()
const num = ref(123)
const inc = () => {
  num.value++
}
</script>

<route>
{
  meta: {
    layout: 'normal'
  }
}
</route>