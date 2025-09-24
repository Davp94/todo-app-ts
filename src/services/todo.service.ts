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
        return this.todos;
    }

    public async createTodo(title: string): Promise<Todo> {
        const newTodo: Todo = {
            id: Date.now(),
            title,
            completed: false,
            createdAt: new Date().toISOString()
        };
        // TODO add api call
        // await fetch("http://todoapp.site/todos")
        return newTodo;
    }

     public async updateTodo(id: number, title: string): Promise<Todo> {
        const newTodo: Todo = {
            id: Date.now(),
            title,
            completed: false,
            createdAt: new Date().toISOString()
        };
        // TODO add api call
        // await fetch("http://todoapp.site/todos")
        return newTodo;
    }

     public async deleteTodo(id: number): Promise<void> {

        // TODO add api call
        // await fetch("http://todoapp.site/todos")
    }



}