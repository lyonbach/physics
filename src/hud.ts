import { Container } from "./container.js";
import { SimpleObject } from "./object.js";

class Hud {
    private context: CanvasRenderingContext2D;
    private container: Container;

    constructor(context: CanvasRenderingContext2D, container: Container) {
        this.context = context;
        this.container = container;
    }

    public getViewValue(value: number): string {
        let viewValue: string;
        if (Math.abs(value) < 0.01) {
            viewValue = "0.00";
        } else {
            viewValue = value.toFixed(2);
        }
        return viewValue;
    }

    public draw() {
        const object: SimpleObject = this.container.objects[0] as SimpleObject;
        if (object) {
            const point = object.getCenterPoint();
            this.context.textAlign = "left";
            this.context.textBaseline = "top";
            this.context.fillStyle = "white";
            this.context.fillText(`Center Point:\n`, 10, 10);
            const viewCoordinates = `(${this.getViewValue(point.x)}, ${this.getViewValue(point.y)})`;
            this.context.fillText(`Coordinates: ${viewCoordinates} px\n`, 10, 30);
            this.context.fillText(`Velocity: (${this.getViewValue(point.velocity.x)}, ${this.getViewValue(point.velocity.y)}) px/sec\n`, 10, 50);
            this.context.fillText(`Acceleration: (${this.getViewValue(point.acceleration.x)}, ${this.getViewValue(point.acceleration.y)}) px/sec²\n`, 10, 70);
            this.context.fillText(`ExternalForce: (${this.getViewValue(point.externalForce.x)}, ${this.getViewValue(point.externalForce.y)}) N\n`, 10, 90);
        }
    }
}

export default Hud;
