export class Todo{
    constructor(data, root){
        this.data = data;
        this.root = root;
        this.render();
    }
    render(){
        this.htmlElment = document.createElement("li");
        this.htmlElment.text = this.data.text;
        this.htmlElment.className = "todo";
        this.root.appendChild(this.htmlElment);

        }
}