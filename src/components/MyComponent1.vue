<template>
    <div>
        <h1>我是组件1,并且只在自己组件中生效</h1>
    </div>

</template>

<script>
export default {
    name: 'MyComponent1',
}
</script>

<style scoped>
    h1 {
        color: red;
    }
</style>