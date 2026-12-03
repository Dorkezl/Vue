<template>
  <div>
    <h1>MyComponent3</h1>
  </div>
  <ul>
    <li v-for="(item, index) in array1" :key="index">{{ item }}</li>
  </ul>
  <p>数组长度：{{ array1.length }}</p>

  <hr />
  <p>我自己的数组：{{ array2 }}</p>
  <button @click="sendList">把数组传给父组件</button>
</template>

<script setup>
import { ref } from 'vue'

defineProps({
  array1: {
    type: Array,
    default: () => []
  }
})

const array2 = ref([1, 2, 3])

const emit = defineEmits(['send-list'])

function sendList() {
  emit('send-list', [...array2.value])
}
</script>

<style scoped>
</style>