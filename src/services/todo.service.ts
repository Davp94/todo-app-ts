import type { Todo } from "../types/todo.type";

export class TodoService {

    //DATA MOCK
    private static todos: Todo[] = [
        {id: 1, title: 'Aprender react', completed: false, createdAt: new Date().toISOString()},
        {id: 2, title: 'Aprender react', completed: false, createdAt: new Date().toISOString()},
        {id: 3, title: 'Aprender react', completed: false, createdAt: new Date().toISOString()},
        {id: 4, title: 'Aprender react', completed: false, createdAt: new Date().toISOString()}
    ] 
    
    public static async getAllTodos(): Promise<Todo[]> {
        // TODO add api call
        // await fetch("http://todoapp.site/todos")
        // await fetch("http://todoapp.site/todos-detail")
        return [...this.todos];
    }

    public static async createTodo(title: string): Promise<Todo> {
        const newTodo: Todo = {
            id: Date.now(),
            title,
            completed: false,
            createdAt: new Date().toISOString()
        };
        // TODO add api call
        // await fetch("http://todoapp.site/todos")
        this.todos.push(newTodo);
        return newTodo;
    }

     public static async updateTodo(id: number, title: string, completed: boolean): Promise<Todo> {
        const todoIndex = this.todos.findIndex(todo => todo.id === id);
        if(todoIndex !== -1){
            this.todos[todoIndex] = {...this.todos[todoIndex], title, completed}
            return this.todos[todoIndex];
        }
        throw new Error('Todo no encontrado')
        // TODO add api call
        // await fetch("http://todoapp.site/todos")
    }

     public static async deleteTodo(id: number): Promise<void> {
        this.todos = this.todos.filter(todo => todo.id !== id);
        // TODO add api call
        // await fetch("http://todoapp.site/todos")
    }



}