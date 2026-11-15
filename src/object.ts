import Edge from "./edge";
import Point from "./point";
import { Vector2 } from "./types";


class PhysicsObject {
    public points: Point[];
    public edges: Edge[];

    constructor(points: Point[], edges: Edge[]) {
        this.points = points;
        this.edges = edges;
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

    public applyForce(force: Vector2, points: Point[]) {
        if (points.length === 0) {
            points = this.points;
        }

        for (const point of points) {
            point.applyForce(force);
        }
    }

    public update(deltaTime: number) {
        for (const edge of this.edges) {
            const force = edge.calculateForce();
            const direction = edge.b.position().subtract(edge.a.position()).normalize();
            const forceVector = direction.multiply(force);
            edge.a.force = edge.a.force.add(forceVector);
            edge.b.force = edge.b.force.add(forceVector.multiply(-1));
        }

        for (const point of this.points) {
            point.update(deltaTime);
        }
    }

    public draw(context: CanvasRenderingContext2D) {

        for (const edge of this.edges) {
            edge.draw(context);
        }

        for (const point of this.points) {
            point.draw(context);
        }

        // Draw triangles formed by points connected by edges
        for (let i = 0; i < this.points.length; i++) {
            for (let j = i + 1; j < this.points.length; j++) {
                for (let k = j + 1; k < this.points.length; k++) {
                    const p1 = this.points[i].position();
                    const p2 = this.points[j].position();
                    const p3 = this.points[k].position();
                    context.fillStyle = "red";
                    context.beginPath();
                    context.moveTo(p1.x, p1.y);
                    context.lineTo(p2.x, p2.y);
                    context.lineTo(p3.x, p3.y);
                    context.closePath();
                    context.fill();
                }
            }
        }

    }

}

export default PhysicsObject;
