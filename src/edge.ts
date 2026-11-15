import Point from "./point";


class Edge {
    public a: Point;
    public b: Point;
    public k: number;
    public name: string;
    private restingLength: number;

    constructor(a: Point, b: Point, coefficient: number=1, name: string="") {
        this.a = a;
        if (!a.edges.includes(this)) {
            a.edges.push(this);
        }
        this.b = b;
        if (!b.edges.includes(this)) {
            b.edges.push(this);
        }

        this.k = coefficient;
        this.restingLength = this.a.position().subtract(this.b.position()).length();
        this.name = name;
    }

    public draw(context: CanvasRenderingContext2D) {
        context.beginPath();
        context.moveTo(this.a.x, this.a.y);
        context.lineTo(this.b.x, this.b.y);
        context.strokeStyle = "white";
        context.lineWidth = 3;
        context.stroke();
    }

    public calculateForce(): number {
        const currentLength = this.a.position().subtract(this.b.position()).length();
        const displacement = currentLength - this.restingLength;
        const forceMagnitude = this.k * displacement;
        return forceMagnitude;
    }

}

export default Edge;
