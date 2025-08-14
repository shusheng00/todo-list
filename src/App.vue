<!-- src/App.vue -->
<template>
  <div class="todo-app">
    <h1>Todo List</h1>

    <!-- 添加任务表单 -->
    <AddTodo 
      @add-todo="addTodo" 
      @show-message="showMessage"
    />

    <!-- 筛选和操作区域 -->
    <TodoFilters 
      :filter="filter"
      :completed-count="completedCount"
      @update:filter="filter = $event"
      @clear-completed="clearCompleted"
    />

    <!-- 任务列表 -->
    <div class="todo-list">
      <transition-group name="todo-list" tag="div">
        <TodoItem
          v-for="(todo, index) in filteredTodos"
          :key="todo.id"
          :todo="todo"
          @edit-todo="editTodo"
          @save-edit="saveEdit"
          @cancel-edit="cancelEdit"
          @delete-todo="deleteTodo"
          @update-priority="updatePriority"
          @show-message="showMessage"
        />
      </transition-group>

      <!-- 空状态 -->
      <div v-if="filteredTodos.length === 0" class="empty-state">
        <p>{{ getEmptyMessage() }}</p>
      </div>
    </div>

    <!-- 统计信息 -->
    <TodoStats 
      :total="todos.length" 
      :completed="completedCount" 
    />

    <!-- 批量操作 -->
    <div class="batch-actions" v-if="todos.length > 0">
      <button @click="markAllCompleted" class="batch-btn">
        全部标记为完成
      </button>
      <button @click="markAllActive" class="batch-btn">
        全部标记为未完成
      </button>
    </div>
  </div>
</template>

<!-- src/App.vue -->
<script>
import AddTodo from './AddTodo.vue';
import TodoItem from './TodoItem.vue';
import TodoFilters from './TodoFilters.vue';
import TodoStats from './TodoStats.vue';
import bus from './bus.js';

// 自定义过滤器
const priorityFilter = function(value) {
  const priorityMap = {
    high: '高优先级',
    medium: '中优先级',
    low: '低优先级'
  }
  return priorityMap[value] || '无优先级'
}

export default {
  name: 'TodoList',
  components: {
    AddTodo,
    TodoItem,
    TodoFilters,
    TodoStats
  },
  filters: {
    priority: priorityFilter
  },
  data() {
    return {
      todos: [],
      nextId: 1,
      filter: 'all', // all, active, completed
      completedCount: 0
    }
  },
  computed: {
    filteredTodos() {
      switch (this.filter) {
        case 'active':
          return this.todos.filter(todo => !todo.completed);
        case 'completed':
          return this.todos.filter(todo => todo.completed);
        default:
          return this.todos;
      }
    }
  },
  watch: {
    todos: {
      handler(newTodos) {
        // 更新完成数量
        this.completedCount = newTodos.filter(todo => todo.completed).length;
        // 保存到localStorage
        this.saveTodos();
      },
      deep: true
    }
  },
  provide() {
    return {
      todoListName: '这是一个学习案例'
    }
  },
  created() {
    // 从localStorage加载数据
    this.loadTodos();
    console.log('TodoList created');
  },
  mounted() {
    console.log('TodoList mounted');
    // 使用 mitt 监听事件
    bus.on('todo-added', this.handleTodoAdded);
    console.log('this.$data------------------>', this.$data);
    console.log('this.$props------------------>', this.$props);
    console.log('this.$el------------------>', this.$el);
    console.log('this.$options------------------>', this.$options);
    console.log('this.$parent------------------>', this.$parent);
    console.log('this.$root------------------>', this.$root);
    console.log('this.$refs------------------>', this.$refs);
    console.log('this.$watch()------------------>', this.$watch);
    console.log('this.$emit()------------------>', this.$emit);
    console.log('this.$forceUpdate------------------>', this.$forceUpdate);
    console.log('this.$nextTick------------------>', this.$nextTick);
  },
  beforeDestroy() {
    // 清理事件监听
    bus.off('todo-added', this.handleTodoAdded);
  },
  methods: {
    // 加载任务数据
    loadTodos() {
      try {
        const savedTodos = localStorage.getItem('todos');
        if (savedTodos) {
          this.todos = JSON.parse(savedTodos);
          // 更新nextId以避免ID冲突
          if (this.todos.length > 0) {
            this.nextId = Math.max(...this.todos.map(todo => todo.id)) + 1;
          }
        }
      } catch (error) {
        console.error('加载任务失败:', error);
        this.$message.error('加载任务失败');
      }
    },
    
    // 保存任务数据
    saveTodos() {
      try {
        localStorage.setItem('todos', JSON.stringify(this.todos));
      } catch (error) {
        console.error('保存任务失败:', error);
        this.$message.error('保存任务失败');
      }
    },

    // 添加任务
    addTodo(text) {
      const newTodo = {
        id: this.nextId++,
        text: text,
        completed: false,
        editing: false,
        editText: '',
        createdAt: new Date(),
        priority: ''
      }

      this.todos.push(newTodo)

      // 使用 mitt 触发事件
      bus.emit('todo-added', newTodo)

      this.$message.success('任务添加成功')
    },

    // 编辑任务
    editTodo(todo) {
      todo.editing = true;
      todo.editText = todo.text;
    },

    // 保存编辑
    saveEdit(todo, newText) {
      if (newText.trim()) {
        todo.text = newText.trim();
        todo.editing = false;
        this.$message.success('任务更新成功');
      } else {
        this.$message.warning('任务内容不能为空');
      }
    },

    // 取消编辑
    cancelEdit(todo) {
      todo.editing = false;
      todo.editText = '';
    },

    // 删除任务
    deleteTodo(id) {
      const index = this.todos.findIndex(todo => todo.id === id);
      if (index !== -1) {
        this.todos.splice(index, 1);
        this.$message.success('任务删除成功');
      }
    },

    // 更新优先级
    updatePriority(payload) {
      const { id, priority } = payload;
      const todo = this.todos.find(t => t.id === id);
      if (todo) {
        todo.priority = priority;
        this.$message.success('优先级更新成功');
      }
    },

    // 清除已完成任务
    clearCompleted() {
      const completedCount = this.todos.filter(todo => todo.completed).length;
      this.todos = this.todos.filter(todo => !todo.completed);
      if (completedCount > 0) {
        this.$message.success(`已清除 ${completedCount} 个已完成任务`);
      } else {
        this.$message.info('没有已完成的任务');
      }
    },

    // 全部标记为完成
    markAllCompleted() {
      const activeTodos = this.todos.filter(todo => !todo.completed);
      activeTodos.forEach(todo => {
        todo.completed = true;
      });
      if (activeTodos.length > 0) {
        this.$message.success(`已将 ${activeTodos.length} 个任务标记为完成`);
      } else {
        this.$message.info('没有未完成的任务');
      }
    },

    // 全部标记为未完成
    markAllActive() {
      const completedTodos = this.todos.filter(todo => todo.completed);
      completedTodos.forEach(todo => {
        todo.completed = false;
      });
      if (completedTodos.length > 0) {
        this.$message.success(`已将 ${completedTodos.length} 个任务标记为未完成`);
      } else {
        this.$message.info('没有已完成的任务');
      }
    },

    // 获取空状态消息
    getEmptyMessage() {
      switch (this.filter) {
        case 'active':
          return '没有未完成的任务';
        case 'completed':
          return '没有已完成的任务';
        default:
          return '暂无任务，添加一个新任务吧！';
      }
    },

    // 显示消息
    showMessage(message) {
      this.$message(message);
    },

    handleTodoAdded(todo) {
      console.log('New todo added:', todo);
    }
  }
}
</script>
<style scoped>
.todo-app {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
  font-family: Arial, sans-serif;
}

h1 {
  text-align: center;
  color: #333;
  margin-bottom: 30px;
}

.todo-list {
  margin-bottom: 20px;
}

/* 列表动画 */
.todo-list-enter-active,
.todo-list-leave-active {
  transition: all 0.3s;
}

.todo-list-enter,
.todo-list-leave-to {
  opacity: 0;
  transform: translateX(30px);
}

.empty-state {
  text-align: center;
  padding: 40px 20px;
  color: #999;
  font-size: 16px;
}

.batch-actions {
  display: flex;
  gap: 10px;
  justify-content: center;
}

.batch-btn {
  padding: 10px 15px;
  background-color: #67c23a;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.batch-btn:hover {
  background-color: #5daf34;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .todo-app {
    padding: 10px;
  }

  .todo-filters {
    flex-direction: column;
    gap: 15px;
  }

  .batch-actions {
    flex-direction: column;
    align-items: center;
  }
}
</style>