import Point from './point.js';
import { Vector2 } from './types.js';
import PhysicsObject from './object.js';

class Container {
    private width: number;
    private height: number;
    public objects: PhysicsObject[] = [];

    constructor(width: number, height: number) {
        this.width = width;
        this.height = height;
    }

    public applyForce(force: Vector2, points: Point[] | null) {
        for (const obj of this.objects) {
            obj.applyForce(force, points ?? []);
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


export default Container;
