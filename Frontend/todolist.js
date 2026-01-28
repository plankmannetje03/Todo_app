import Todo from "./todo.js";
export class TodoList{
   
    constructor(){
         this.listEl = document.querySelector("#list");
         this.url =  "https://localhost:8080/api/no_sec/getTodos.php";
    }
    getTodos(){
}
    async getTodos(){
       let response = await fetch(this.url);
       let data = await response.json();
       for(let i = 0; i < data.length; i++){
       new Todo(data[i], this.listEl);
    }
}

}