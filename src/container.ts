import Point from './point.js';
import { Vector2 } from './types.js';

class Container {
    private width: number;
    private height: number;
    public points: Point[] = [];

    constructor(width: number, height: number) {
        this.width = width;
        this.height = height;
    }

    public applyForce(force: Vector2) {
        for (const point of this.points) {
            point.applyForce(force);
        }
    }

    public update(deltaTime: number) {
        for (const point of this.points) {
            point.update(deltaTime);
        }
    }

    public draw(context: CanvasRenderingContext2D, deltaTime: number) {
        context.fillStyle = 'black';
        context.fillRect(0, 0, this.width, this.height);

        for (const point of this.points) {
            point.draw(context);
        }
    }
}


export default Container;
