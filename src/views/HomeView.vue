<script setup>
import { ref } from 'vue'

const world = '世界'
const count = ref(0)
const flag = ref(false)
const list1 = ref([
  { id: 1, name: '张三' },
  { id: 2, name: '李四' },
  { id: 3, name: '王五' },
])

function changeFlag1() {
  flag.value = !flag.value
  count.value += 1
  console.log('count 现在是：', count.value)
}

// 接收「按钮文字」这个字符串
function changeFlag2(text) {
  console.log('按钮文字是：', text)
}

// 总入口
function changeFlag(text) {
  changeFlag1()
  changeFlag2(text)
}
</script>

<template>
  <main>
    <h1>首页</h1>
    <p>你好，{{ world }}</p>
    <p>点击次数：{{ count }}</p>
  </main>
  <div v-if="flag">Hello</div>
  <div v-else>Vue</div>
  <div v-show="flag">你好,Vue</div>
  <ul>
    <li v-for="value in list1" :key="value.id">
      {{ value.name }}
    </li>
  </ul>

  <!-- 方案 A：文字写死，直接传字符串 -->
  <button @click="changeFlag('切换')">切换</button>

  <!-- 方案 B：运行时读取按钮自己的文字 -->
  <button @click="changeFlag($event.target.textContent.trim())">
    {{ flag ? '隐藏' : '显示' }}
  </button>
</template>
