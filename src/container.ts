import { Vector2 } from './types.js';
import { Point } from './component.js';
import { PhysicsObject } from './object.js';

class Container {
    public width: number;
    public height: number;
    public position: Vector2;
    public objects: PhysicsObject[] = [];

    public leftExtreme: number;
    public rightExtreme: number;
    public topExtreme: number;
    public bottomExtreme: number;

    constructor(position: Vector2, width: number, height: number) {
        this.position = position;
        this.width = width;
        this.height = height;

        this.leftExtreme = this.position.x;
        this.rightExtreme = this.position.x + this.width;
        this.topExtreme = this.position.y;
        this.bottomExtreme = this.position.y + this.height;

    }

    public applyForce(force: Vector2, point?: Point) {
        for (const obj of this.objects) {
            obj.applyForce(force, point);
        }
    }

    public update(deltaTime: number) {
        for (const obj of this.objects) {
            obj.update(deltaTime);
        }
    }

    public draw(context: CanvasRenderingContext2D, deltaTime: number) {
        context.fillStyle = 'black';
        context.fillRect(0, 0, this.width, this.height);

        for (const obj of this.objects) {
            obj.draw(context);
        }
    }
}


export { Container };
