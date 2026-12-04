<template>
  <!-- 必须把 count 渲染出来，改它才会触发重新渲染 -->
  <button @click="changeData">点击我（{{ count }}）</button>
</template>

<script setup>
import {
  ref,
  onBeforeMount, onMounted,
  onBeforeUpdate, onUpdated,
  onBeforeUnmount, onUnmounted
} from 'vue'

const count = ref(0)

// beforeCreate / created 在 Composition API 里没有对应钩子，
// 直接写在顶层即可（setup 执行时机就在 beforeCreate 之后、created 之前）
console.log('创建阶段：setup 顶层执行')

onBeforeMount(() => {
  console.log('beforeMount: 渲染之前')
})
onMounted(() => {
  console.log('mounted: 组件渲染完成')
})

onBeforeUpdate(() => {
  console.log('beforeUpdate: 组件更新之前')
})
onUpdated(() => {
  console.log('updated: 组件更新完成')
})

onBeforeUnmount(() => {
  console.log('beforeUnmount: 组件卸载之前')
})
onUnmounted(() => {
  console.log('unmounted: 组件卸载完成')
})

function changeData() {
  count.value++          // 每次点击 +1，模板里的 {{ count }} 变化 → 触发更新
  console.log('数据更新了')
}
</script>