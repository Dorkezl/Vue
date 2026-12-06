<script setup>
import { ref, onMounted } from 'vue'
// ✅ import 必须写在 <script setup> 里面
import MyComponent1 from '@/components/MyComponent1.vue'
import MyComponent2 from '@/components/MyComponent2.vue'
import MyComponent3 from '@/components/MyComponent3.vue'

const array1 = ref(['a', 'b', 'c'])
const world = '世界'
const count = ref(0)
const flag = ref(false)
const list1 = ref([
  { id: 1, name: '张三' },
  { id: 2, name: '李四' },
  { id: 3, name: '王五' },
])

// ✅ 用 ref 才能被 v-model 双向绑定
const username = ref('')
const password = ref('')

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

// ✅ 不用 this，直接访问 ref
function clickgetUsername() {
  console.log('用户名：', username.value)
  console.log('密码：', password.value)
}

// ❌ 删掉 components: {} —— script setup 不需要注册组件

const array2 = ref([])
function getList(list) {
  array2.value = list
  console.log('array2 现在是：', array2.value)
}


import MyComponent4 from '@/components/MyComponent4.vue'


import axios from 'axios'

const baseURL = 'https://www.baidu.com'


axios.get('https://jsonplaceholder.typicode.com/posts/1')
  .then(res => {
    console.log('GET 成功', res.status, res.data)
  })
  .catch(err => console.log('GET 失败', err.message))

axios.post('https://jsonplaceholder.typicode.com/posts', {
  title: 'hello',
  body: 'world',
  userId: 1,
})
  .then(res => {
    console.log('POST 成功', res.status, res.data)   // 预期 201 + 带回 id:101
  })
  .catch(err => console.log('POST 失败', err.message))


import api from '../api'
onMounted(() => {
    api.getBaidu()
    .then(res => {
        console.log(res)
    })
    .catch(err => console.log('百度请求失败：', err.message))
})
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

  <input type="text" v-model.lazy="username" placeholder="用户名" />
  <input type="password" v-model.trim="password" placeholder="密码" />
  <p>用户名：{{ username }}</p>
  <p>密码：{{ password }}</p>
  <button @click="clickgetUsername">登录</button>

  <!-- ✅ import 之后直接在模板里用，不用注册 -->
  <MyComponent1 />
  <MyComponent2 />
  <MyComponent3 :array1="array1" @send-list="getList" />

  <hr />
  <h2>来自子组件的数组</h2>
  <p v-if="array2.length === 0">还没收到数据，点上面那个「把数组传给父组件」</p>
  <ul v-else>
    <li v-for="(item, index) in array2" :key="index">{{ item }}</li>
  </ul>
  <p>共 {{ array2.length }} 项</p>

  <MyComponent4 />



</template>
