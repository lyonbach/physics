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

    public applyForce(force: Vector2) {
        this.force = force;
    }

    public update(deltaTime: number) {
        console.log(`Acceleration: (${this.acceleration.x}, ${this.acceleration.y})`);
        console.log(`Force: (${this.force.x}, ${this.force.y})`);
        this.acceleration = this.force.divide(this.mass);
        this.velocity = this.velocity.add(this.acceleration.multiply(deltaTime));
        this.x += this.velocity.x * deltaTime;
        this.y += this.velocity.y * deltaTime;
    }

    public draw(context: CanvasRenderingContext2D) {
        context.beginPath();
        context.fillStyle = 'yellow';
        context.arc(this.x, this.y, 10, 0, Math.PI * 2);
        context.fill();
    }
}

export default Point;