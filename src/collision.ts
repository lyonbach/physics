import { PhysicsObject } from './object.js'
import { Container } from './container.js'
import { Point } from './component.js'
import { Vector2 } from './types.js'

class CollisionResult {
    left: Array<Point>;
    right: Array<Point>;
    top: Array<Point>;
    bottom: Array<Point>;

    constructor(
        left: Array<Point>=[],
        right: Array<Point>=[],
        top: Array<Point>=[],
        bottom: Array<Point>=[]){
            this.left = left;
            this.right = right;
            this.top = top;
            this.bottom = bottom;
    }

    public any() : boolean {
        return this.left.length > 0 || this.right.length > 0 || this.top.length > 0 || this.bottom.length > 0;
    }

    public debug(): void {
        if (this.left.length > 0) {
            console.debug("Colliding with left:", this.left);
        }
        if (this.right.length > 0) {
            console.debug("Colliding with right:", this.right);
        }
        if (this.top.length > 0) {
            console.debug("Colliding with top:", this.top);
        }
        if (this.bottom.length > 0) {
            console.debug("Colliding with bottom:", this.bottom);
        }
    }
}


class CollisionChecker {
    public objects: PhysicsObject[];

    constructor(container: Container) {
        this.objects = container.objects;
    }

    public checkCollisionWithContainer(container: Container, object: PhysicsObject) : CollisionResult{
        let collidingLeft = [], collidingRight = [], collidingTop = [], collidingBottom = [];
        for (const point of object.points) {
            if (point.x <= container.leftExtreme) {
                collidingLeft.push(point);
            }
            if (point.x >= container.rightExtreme) {
                collidingRight.push(point);
            }
            if (point.y <= container.topExtreme) {
                collidingTop.push(point);
            }
            if (point.y >= container.bottomExtreme) {
                collidingBottom.push(point);
            }
        }

        return new CollisionResult(collidingLeft, collidingRight, collidingTop, collidingBottom);
    }

}


class CollisionSolver {
    public container: Container;
    public dampFactor: number;

    constructor(container: Container, dampFactor: number) {
        this.container = container;
        this.dampFactor = dampFactor;
    }

    public solve(result: CollisionResult){
        if (!result.any()) {
            return;
        }
        result.debug();
        for (const point of result.left) {
            point.x = Math.max(point.x, this.container.leftExtreme);
            point.velocity.x = point.velocity.multiply(-this.dampFactor).x;
        }
        for (const point of result.right) {
            point.x = Math.min(point.x, this.container.rightExtreme);
            point.velocity.x = point.velocity.multiply(-this.dampFactor).x;
        }
        for (const point of result.top) {
            point.y = Math.max(point.y, this.container.topExtreme);
            point.velocity.y = point.velocity.multiply(-this.dampFactor).y;
        }
        for (const point of result.bottom) {
            point.y = Math.min(point.y, this.container.bottomExtreme);
            if (Math.abs(point.velocity.y) < 0.01) {
                point.velocity.y = new Vector2(0, 0).y;
            } else {
                point.velocity.y = point.velocity.multiply(-this.dampFactor).y;
            }
        }
    }
}

export { CollisionChecker, CollisionSolver };
