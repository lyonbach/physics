import { Vector2 } from './types.js';

class Point {
    public x: number;
    public y: number;
    public mass: number;
    public velocity: Vector2;
    public acceleration: Vector2;
    public force: Vector2;

    constructor(x: number, y: number, mass: number) {
        this.x = x;
        this.y = y;
        this.mass = mass;
        this.velocity = new Vector2(0, 0);
        this.acceleration = new Vector2(0, 0);
        this.force = new Vector2(0, 0);
    }

    public position(): Vector2 {
        return new Vector2(this.x, this.y);
    }

    public applyForce(force: Vector2) {
        this.force = force;
    }

    public update(deltaTime: number) {
        this.acceleration = this.force.divide(this.mass);
        this.velocity = this.velocity.add(this.acceleration.multiply(deltaTime));
        this.x += this.velocity.x * deltaTime;
        this.y += this.velocity.y * deltaTime;
    }

    public draw(context: CanvasRenderingContext2D) {
        context.fillStyle = "yellow"; // Set the point color
        context.beginPath();
        context.arc(this.x, this.y, 5, 0, Math.PI * 2);
        context.fill();
    }

}

export default Point;