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

    }

}

export default PhysicsObject;
