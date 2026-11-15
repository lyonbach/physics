import Container from "./container";

class Hud {
    private context: CanvasRenderingContext2D;
    private container: Container;

    constructor(context: CanvasRenderingContext2D, container: Container) {
        this.context = context;
        this.container = container;
    }

    public draw() {
        const points = this.container.objects.flatMap(obj => obj.points);
        if (points.length === 0) {
            return;
        }

        const point = points[4];
        this.context.textAlign = "left";
        this.context.textBaseline = "top";
        this.context.fillStyle = "white";
        this.context.fillText(`Point:\n`, 10, 10);
        this.context.fillText(`Coordinates: (${point.x}, ${point.y})\n`, 10, 30);
        this.context.fillText(`Velocity: (${point.velocity.x}, ${point.velocity.y})\n`, 10, 50);
        this.context.fillText(`Acceleration: (${point.acceleration.x}, ${point.acceleration.y})\n`, 10, 70);
        this.context.fillText(`Force: (${point.externalForce.x}, ${point.externalForce.y})\n`, 10, 90);
    }
}

export default Hud;