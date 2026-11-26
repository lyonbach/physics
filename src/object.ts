import { Vector2 } from "./types.js";
import { Point, Edge } from "./component.js";


class PhysicsObject {
    public points: Point[];
    public edges: Edge[];
    public mass: number;

    constructor(points: Point[], edges: Edge[]) {
        this.points = points;
        this.edges = edges;
        this.mass = points.reduce((sum, point) => sum + point.mass, 0);
    }

    public addPoint(point: Point) {
        this.points.push(point);
    }

    public removePoint(point: Point) {
        const index = this.points.indexOf(point);
        if (index !== -1) {
            this.points.splice(index, 1);
        }
    }

    public applyForce(force: Vector2, point?: Point) {
        if (point) {
            point.applyForce(force);
        } else {
            for (const point of this.points) {
                point.applyForce(force);
            }
        }
    }

    public update(deltaTime: number) {
        for (const edge of this.edges) {
            const force = edge.calculateForce(deltaTime);
            const direction = edge.b.position().subtract(edge.a.position()).normalize();
            let forceVector = direction.multiply(force);
            edge.a.force = edge.a.force.add(forceVector);
            edge.b.force = edge.b.force.add(forceVector.multiply(-1));
        }

        for (const point of this.points) {
            point.update(deltaTime);
        }
    }

    public draw(context: CanvasRenderingContext2D) {
        
        // Draw triangles formed by points connected by edges
        for (let i = 0; i < this.points.length; i++) {
            for (let j = i + 1; j < this.points.length; j++) {
                for (let k = j + 1; k < this.points.length; k++) {
                    const p1 = this.points[i].position();
                    const p2 = this.points[j].position();
                    const p3 = this.points[k].position();
                    context.fillStyle = "rgba(120, 160, 0, .7)";
                    context.beginPath();
                    context.moveTo(p1.x, p1.y);
                    context.lineTo(p2.x, p2.y);
                    context.lineTo(p3.x, p3.y);
                    context.closePath();
                    context.fill();
                }
            }
        }

        for (const edge of this.edges) {
            edge.draw(context);
        }

        for (const point of this.points) {
            point.draw(context);
        }


    }

}

class SimpleObject extends PhysicsObject {
    public position: Vector2;
    public pointMass: number;
    public k: number;
    public c: number;
    public size: number;

    public center: Point;
    public getCenterPoint(): Point {
        return this.center;
    }

    constructor(position: Vector2, pointMass: number, k: number, c: number, size: number, points: Point[], edges: Edge[]) {
        super(points, edges);
        this.position = position;
        this.pointMass = pointMass;
        this.k = k;
        this.c = c;
        this.size = size;
        this.center = new Point(position.x, position.y, pointMass, "c");
    }
}

class Square extends SimpleObject {
    constructor(position: Vector2, pointMass: number, k: number, c: number, size: number) {
        const p0 = new Point( position.x, position.y, pointMass, "c");
        const p1 = new Point( position.x + -0.5 * size, position.y + -0.5 * size, pointMass, "1");
        const p2 = new Point( position.x + -0.5 * size, position.y +  0.5 * size, pointMass, "2");
        const p3 = new Point( position.x +  0.5 * size, position.y +  0.5 * size, pointMass, "3");
        const p4 = new Point( position.x +  0.5 * size, position.y + -0.5 * size, pointMass, "4");

        const e1 = new Edge(p0, p1, k, c, "e1");
        const e2 = new Edge(p0, p2, k, c, "e2");
        const e3 = new Edge(p0, p3, k, c, "e3");
        const e4 = new Edge(p0, p4, k, c, "e4");
        const e5 = new Edge(p1, p2, k, c, "e5");
        const e6 = new Edge(p2, p3, k, c, "e6");
        const e7 = new Edge(p3, p4, k, c, "e7");
        const e8 = new Edge(p4, p1, k, c, "e8");

        super(position, pointMass, k, c, size, [p0, p1, p2, p3, p4], [e1, e2, e3, e4, e5, e6, e7, e8]);
        this.center = p0;
        this.k = k;
        this.c = c;
        this.pointMass = pointMass;
        this.size = size;
        this.position = position;
    }
}

class Triangle extends SimpleObject {
    constructor(position: Vector2, pointMass: number, k: number, c: number, size: number) {
        const p0 = new Point( position.x, position.y, pointMass, "c");
        const p1 = new Point( position.x + -0.5 * size, position.y + 0.3 * size, pointMass, "1");
        const p2 = new Point( position.x +  0.5 * size, position.y + 0.3 * size, pointMass, "2");
        const p3 = new Point( position.x +  0.0 * size, position.y - 0.6 * size, pointMass, "3");

        const e1 = new Edge(p0, p1, k, c, "e1");
        const e2 = new Edge(p0, p2, k, c, "e2");
        const e3 = new Edge(p0, p3, k, c, "e3");
        const e4 = new Edge(p1, p2, k, c, "e4");
        const e5 = new Edge(p2, p3, k, c, "e5");
        const e6 = new Edge(p3, p1, k, c, "e6");

        super(position, pointMass, k, c, size, [p0, p1, p2, p3], [e1, e2, e3, e4, e5, e6]);
        this.center = p0;
        this.k = k;
        this.c = c;
        this.pointMass = pointMass;
        this.size = size;
        this.position = position;
    }
}


export {PhysicsObject, SimpleObject, Square, Triangle};
