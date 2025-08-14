<!-- src/components/TodoStats.vue -->
<template>
  <div class="todo-stats">
    <p>总任务数: {{ total }}</p>
    <p>已完成: {{ completed }}</p>
    <p>未完成: {{ total - completed }}</p>
  </div>
</template>

<script>
export default {
  name: 'TodoStats',
  props: {
    total: {
      type: Number,
      default: 0
    },
    completed: {
      type: Number,
      default: 0
    }
  }
}
</script>

<style scoped>
.todo-stats {
  background-color: #f5f5f5;
  padding: 15px;
  border-radius: 4px;
  margin-bottom: 20px;
  display: flex;
  justify-content: space-around;
}

.todo-stats p {
  margin: 0;
  font-size: 14px;
  color: #666;
}

@media (max-width: 768px) {
  .todo-stats {
    flex-direction: column;
    gap: 10px;
    text-align: center;
  }
}
</style>