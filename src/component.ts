import { Vector2 } from './types.js';


class Point {
    public x: number;
    public y: number;
    public mass: number;
    public velocity: Vector2;
    public acceleration: Vector2;
    public force: Vector2;
    public edges: Edge[] = [];
    public name: string;
    public externalForce: Vector2 = new Vector2(0, 0);
    public environmentalForce: Vector2 = new Vector2(0, 0);

    constructor(x: number, y: number, mass: number=1, name: string="") {
        this.x = x;
        this.y = y;
        this.mass = mass;
        this.velocity = new Vector2(0, 0);
        this.acceleration = new Vector2(0, 0);
        this.force = new Vector2(0, 0);
        this.name = name;
    }

    public position(): Vector2 {
        return new Vector2(this.x, this.y);
    }

    public applyForce(force: Vector2) {
        this.externalForce = force;
    }

    public update(deltaTime: number) {
        this.force = this.force.add(this.externalForce).add(this.environmentalForce);
        this.acceleration = this.force.divide(this.mass);
        this.velocity = this.velocity.add(this.acceleration.multiply(deltaTime));
        this.x += this.velocity.x * deltaTime;
        this.y += this.velocity.y * deltaTime;
        this.force = new Vector2(0, 0);
        this.environmentalForce = new Vector2(0, 0);
    }

    public draw(context: CanvasRenderingContext2D) {
        let color: string = "red";
        if (this.name == "1") {
            color = "red";
        } else {
            color = "yellow";
        }
        context.fillStyle = color; // Set the point color based on the name
        context.beginPath();
        context.arc(this.x, this.y, 5, 0, Math.PI * 2);
        context.fill();
    }

    /*override toString for debugging purposes*/
    public toString(): string {
        return `Point(x: ${this.x}, y: ${this.y}, mass: ${this.mass}, name: ${this.name})`;
    }

}

class Edge {
    public a: Point;
    public b: Point;
    public k: number;
    public c: number;
    public name: string;
    private restingLength: number;

    private previousLength: number;

    constructor(a: Point, b: Point, k: number=1, c: number=1, name: string="") {
        this.a = a;
        if (!a.edges.includes(this)) {
            a.edges.push(this);
        }

        this.b = b;
        if (!b.edges.includes(this)) {
            b.edges.push(this);
        }

        this.k = k;
        this.c = c;
        this.restingLength = this.a.position().subtract(this.b.position()).length();
        this.name = name;

        this.previousLength = this.restingLength;
        
    }

    public draw(context: CanvasRenderingContext2D) {
        context.beginPath();
        context.moveTo(this.a.x, this.a.y);
        context.lineTo(this.b.x, this.b.y);
        context.strokeStyle = "white";
        context.lineWidth = 3;
        context.stroke();
    }

    public calculateForce(deltaTime: number): number {
        const currentLength = this.a.position().subtract(this.b.position()).length();
        const displacementSpeed = (currentLength - this.previousLength) / deltaTime;
        this.previousLength = currentLength;
        const dampingForce = displacementSpeed === 0 ? 0 : this.c * displacementSpeed;
        const displacement = currentLength - this.restingLength;
        const springForce = (this.k * displacement);

        if (isNaN(springForce) && isNaN(dampingForce)) {
            return 0;
        } else if (isNaN(springForce)) {
            return dampingForce;
        } else if (isNaN(dampingForce)) {
            return springForce;
        }

        return springForce + dampingForce;
    }

}

export { Point, Edge };
