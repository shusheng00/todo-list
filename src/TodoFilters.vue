<!-- src/components/TodoFilters.vue -->
<template>
  <div class="todo-filters">
    <div class="filter-buttons">
      <button
        v-for="item in filterOptions"
        :key="item.value"
        @click="$emit('update:filter', item.value)"
        :class="{ active: filter === item.value }"
        class="filter-btn"
      >
        {{ item.text }}
      </button>
    </div>

    <div class="todo-actions">
      <button 
        v-if="completedCount > 0" 
        @click="$emit('clear-completed')" 
        class="clear-completed-btn"
      >
        清除已完成
      </button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'TodoFilters',
  props: {
    filter: {
      type: String,
      default: 'all'
    },
    completedCount: {
      type: Number,
      default: 0
    }
  },
  data() {
    return {
      filterOptions: [
        { value: 'all', text: '全部' },
        { value: 'active', text: '未完成' },
        { value: 'completed', text: '已完成' }
      ]
    }
  }
}
</script>

<style scoped>
.todo-filters {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding: 15px 0;
  border-top: 1px solid #eee;
  border-bottom: 1px solid #eee;
}

.filter-buttons {
  display: flex;
  gap: 10px;
}

.filter-btn {
  padding: 8px 15px;
  border: 1px solid #ddd;
  background: white;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s;
}

.filter-btn:hover {
  border-color: #409eff;
}

.filter-btn.active {
  background-color: #409eff;
  color: white;
  border-color: #409eff;
}

.clear-completed-btn {
  padding: 8px 15px;
  background-color: #f56c6c;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.clear-completed-btn:hover {
  background-color: #e64a4a;
}
</style>