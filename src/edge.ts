import Point from "./point";


class Edge {
    a: Point;
    b: Point;
    k: number;
    restingLength: number;

    constructor(a: Point, b: Point, coefficient: number=1) {
        this.a = a;
        this.b = b;
        this.k = coefficient;
        this.restingLength = this.a.position().subtract(this.b.position()).length();
        
    }

    public draw(context: CanvasRenderingContext2D) {
        context.beginPath();
        context.moveTo(this.a.x, this.a.y);
        context.lineTo(this.b.x, this.b.y);
        context.strokeStyle = "white";
        context.stroke();
    }

    public update() {
        
    }

}

export default Edge;
