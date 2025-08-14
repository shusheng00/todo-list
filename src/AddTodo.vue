<!-- src/components/AddTodo.vue -->
<template>
  <div class="add-todo">
    <input 
      v-model="newTodo" 
      @keyup.enter="addTodo" 
      placeholder="添加新任务..." 
      class="todo-input" 
      ref="todoInput" 
    />
    <button @click="addTodo" class="add-btn">添加</button>
  </div>
</template>

<script>
export default {
  name: 'AddTodo',
  inject: ['todoListName'],
  data() {
    return {
      newTodo: ''
    }
  },
  mounted() {
    console.log('provide/inject示例, todoListName', this.todoListName)
    this.$refs.todoInput.focus();
  },
  methods: {
    addTodo() {
      if (this.newTodo.trim() === '') {
        this.$emit('show-message', { type: 'warning', message: '请输入任务内容' });
        return;
      }
      
      this.$emit('add-todo', this.newTodo.trim());
      this.newTodo = '';
    }
  },
  
}
</script>

<style scoped>
.add-todo {
  display: flex;
  margin-bottom: 20px;
}

.todo-input {
  flex: 1;
  padding: 12px 15px;
  border: 1px solid #ddd;
  border-radius: 4px 0 0 4px;
  font-size: 16px;
  outline: none;
}

.todo-input:focus {
  border-color: #409eff;
}

.add-btn {
  padding: 12px 20px;
  background-color: #42b983;
  color: white;
  border: none;
  border-radius: 0 4px 4px 0;
  cursor: pointer;
  font-size: 16px;
  transition: background-color 0.3s;
}

.add-btn:hover {
  background-color: #359c6d;
}
</style>