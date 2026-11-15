import Container from './container.js';
import Point from './point.js';
import Hud from './hud.js';
import { Vector2 } from './types.js';
import PhysicsObject from './object.js';
import Edge from './edge.js';


class App {
    private previousTime: number | null;
    private context: CanvasRenderingContext2D;
    private container: Container;
    private hud: Hud;
    private screenWidth!: number;
    private screenHeight!: number;


    constructor(context: CanvasRenderingContext2D) {
        this.context = context;
        this.resizeCanvas();
        this.previousTime = null;

        this.container = new Container(
            this.screenWidth,
            this.screenHeight
        );

        // Temporary points and object for testing purposes
        const p1 = new Point(
            this.screenWidth / 2 - 100,
            this.screenHeight / 2 - 100,
            1);
        
        const p2 = new Point(
            this.screenWidth / 2 + 100,
            this.screenHeight / 2 - 100,
            1);

        const p3 = new Point(
            this.screenWidth / 2 + 100,
            this.screenHeight / 2 + 100,
            1);

        const p4 = new Point(
            this.screenWidth / 2 - 100,
            this.screenHeight / 2 + 100,
            1);

        const e1 = new Edge(p1, p2);
        const e2 = new Edge(p2, p3);
        const e3 = new Edge(p3, p4);
        const e4 = new Edge(p4, p1);
        const e5 = new Edge(p1, p3);
        const e6 = new Edge(p2, p4);
        const obj1 = new PhysicsObject([p1, p2, p3, p4], [e1, e2, e3, e4, e5, e6]);

        this.container.objects.push(obj1);
        // 

        this.hud = new Hud(this.context, this.container);

        window.addEventListener("resize", this.resizeCanvas.bind(this));
        window.addEventListener("keydown", this.handleKeyDown.bind(this));
        window.addEventListener("keyup", this.handleKeyUp.bind(this));
        window.addEventListener("mousedown", this.handleMouseDown.bind(this));
        window.addEventListener("mouseup", this.handleMouseUp.bind(this));
    }

    private resizeCanvas(): void {
        if (!this.context) {
            return;
        }

        const dpr = window.devicePixelRatio || 1;

        this.screenWidth = window.innerWidth;
        this.screenHeight = window.innerHeight;

        this.context.canvas.width = Math.round(this.screenWidth * dpr);
        this.context.canvas.height = Math.round(this.screenHeight * dpr);

        this.context.canvas.style.width = `${this.screenWidth}px`;
        this.context.canvas.style.height = `${this.screenHeight}px`;

        this.context.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    public run(timestamp: number) {
        if (this.previousTime === null) {
            this.previousTime = timestamp;
        }
        const deltaTime = Math.min((timestamp - this.previousTime) / 1000, 0.05);
        this.container.update(deltaTime);
        this.container.draw(this.context, deltaTime);
        this.hud.draw();
        this.previousTime = timestamp;
        requestAnimationFrame(this.run.bind(this));
    }

    private handleKeyDown(event: KeyboardEvent): void {
    }

    private handleKeyUp(event: KeyboardEvent): void {
    }

    private handleMouseDown(event: MouseEvent): void {
        // Find the vector from the center of the screen to the mouse position
        const centerX = this.screenWidth / 2;
        const centerY = this.screenHeight / 2;
        const mouseX = event.clientX;
        const mouseY = event.clientY;

        const forceVec = new Vector2(mouseX - centerX, mouseY - centerY);
        const forceMagnitude = forceVec.length();
        this.container.applyForce(forceVec, [this.container.objects[0].points[0]]);
    }

    private handleMouseUp(event: MouseEvent): void {
        this.container.applyForce(new Vector2(0, 0), null);
    }
}

export default App;