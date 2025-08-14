<!-- src/components/TodoItem.vue -->
<template>
  <div class="todo-item" :class="{ completed: todo.completed }">
    <!-- 显示模式 -->
    <div v-if="!todo.editing" class="todo-content">
      <input type="checkbox" v-model="todo.completed" class="todo-checkbox" />
      <span class="todo-text">{{ todo.text }}</span>
      <div class="todo-meta">
        <span class="todo-date">{{ formatDate(todo.createdAt) }}</span>
        <span v-if="todo.priority" class="priority-tag" :class="todo.priority">
          {{ getPriorityText(todo.priority) }}
        </span>
      </div>
      <div class="todo-actions">
        <select v-model="todo.priority" @change="updatePriority" class="priority-select">
          <option value="">优先级</option>
          <option value="high">高</option>
          <option value="medium">中</option>
          <option value="low">低</option>
        </select>
        <button @click="editTodo" class="edit-btn">编辑</button>
        <button @click="deleteTodo" class="delete-btn">删除</button>
      </div>
    </div>

    <!-- 编辑模式 -->
    <div v-else class="todo-edit">
      <input 
        v-model="editText" 
        @keyup.enter="saveEdit" 
        @blur="saveEdit" 
        v-focus 
        class="edit-input" 
      />
      <button @click="saveEdit" class="save-btn">保存</button>
      <button @click="cancelEdit" class="cancel-btn">取消</button>
    </div>
  </div>
</template>

<script>
export default {
  name: 'TodoItem',
  props: {
    todo: {
      type: Object,
      required: true
    }
  },
  data() {
    return {
      editText: ''
    }
  },
  directives: {
    // 自动聚焦指令
    focus: {
      inserted(el) {
        el.focus()
      }
    }
  },
  methods: {
    editTodo() {
      this.$emit('edit-todo', this.todo);
    },
    saveEdit() {
      if (this.editText.trim() === '') {
        this.$emit('show-message', { type: 'error', message: '任务内容不能为空' });
        return;
      }
      
      this.$emit('save-edit', { todo: this.todo, text: this.editText.trim() });
    },
    cancelEdit() {
      this.$emit('cancel-edit', this.todo);
    },
    deleteTodo() {
      this.$emit('delete-todo', this.todo.id);
    },
    updatePriority() {
      this.$emit('update-priority', this.todo);
    },
    formatDate(date) {
      if (!date) return '';
      const d = new Date(date);
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      return `${year}-${month}-${day}`;
    },
    getPriorityText(priority) {
      const priorityMap = {
        high: '高',
        medium: '中',
        low: '低'
      };
      return priorityMap[priority] || '';
    }
  },
  watch: {
    'todo.editing'(newVal) {
      if (newVal) {
        this.editText = this.todo.text;
      }
    }
  }
}
</script>

<style scoped>
.todo-item {
  display: flex;
  align-items: center;
  padding: 15px;
  border: 1px solid #eee;
  border-radius: 4px;
  margin-bottom: 10px;
  background-color: #fafafa;
  transition: all 0.3s;
}

.todo-item:hover {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.todo-item.completed {
  background-color: #f0f0f0;
}

.todo-item.completed .todo-text {
  text-decoration: line-through;
  color: #999;
}

.todo-content {
  display: flex;
  align-items: center;
  width: 100%;
  gap: 10px;
}

.todo-checkbox {
  transform: scale(1.2);
  cursor: pointer;
}

.todo-text {
  flex: 1;
  font-size: 16px;
}

.todo-meta {
  display: flex;
  flex-direction: column;
  color: #999;
  font-size: 12px;
  min-width: 80px;
  text-align: center;
}

.priority-tag {
  display: inline-block;
  padding: 2px 6px;
  border-radius: 3px;
  font-size: 10px;
  margin-top: 3px;
}

.priority-tag.high {
  background-color: #f56c6c;
  color: white;
}

.priority-tag.medium {
  background-color: #e6a23c;
  color: white;
}

.priority-tag.low {
  background-color: #67c23a;
  color: white;
}

.todo-actions {
  display: flex;
  gap: 5px;
  align-items: center;
}

.priority-select {
  padding: 2px 5px;
  border: 1px solid #ddd;
  border-radius: 3px;
  font-size: 12px;
}

.edit-btn,
.delete-btn,
.save-btn,
.cancel-btn {
  padding: 5px 10px;
  border: none;
  border-radius: 3px;
  cursor: pointer;
  font-size: 14px;
  transition: background-color 0.3s;
}

.edit-btn {
  background-color: #409eff;
  color: white;
}

.edit-btn:hover {
  background-color: #1a8bff;
}

.delete-btn {
  background-color: #f56c6c;
  color: white;
}

.delete-btn:hover {
  background-color: #e64a4a;
}

.save-btn {
  background-color: #42b983;
  color: white;
}

.save-btn:hover {
  background-color: #359c6d;
}

.cancel-btn {
  background-color: #909399;
  color: white;
}

.cancel-btn:hover {
  background-color: #7a7d82;
}

.todo-edit {
  display: flex;
  align-items: center;
  width: 100%;
  gap: 10px;
}

.edit-input {
  flex: 1;
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 16px;
  outline: none;
}

.edit-input:focus {
  border-color: #409eff;
}
</style>