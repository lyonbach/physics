import Container from './container.js';
import Hud from './hud.js';
import { Vector2 } from './types.js';
import { PhysicsObject, SimpleSquare } from './object.js';
import { EarthEnvironment, Environment, MoonEnvironment } from './environment.js';
import { Point } from './component.js';


class App {
    private previousTime: number | null;
    private context: CanvasRenderingContext2D;
    private container: Container;
    private environment: Environment;
    private hud: Hud;
    private screenWidth!: number;
    private screenHeight!: number;

    private isMouseDown: boolean = false;
    private mousePosition: Vector2 | null = null;

    private physicsAccumulator: number = 0;
    private physicsDt: number = 1 / 240;

    constructor(context: CanvasRenderingContext2D) {
        this.context = context;
        this.resizeCanvas();
        this.previousTime = null;

        this.container = new Container( this.screenWidth, this.screenHeight);
        const position = new Vector2(this.screenWidth / 2, this.screenHeight / 2);
        var square = new SimpleSquare(position, 1, 2000, 10, 100);
        this.container.objects.push(square);
        this.environment = new EarthEnvironment();
        this.hud = new Hud(this.context, this.container);

        window.addEventListener("resize", this.resizeCanvas.bind(this));
        window.addEventListener("mousemove", this.handleMouseMove.bind(this));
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
        // Accumulate physics time
        this.physicsAccumulator += deltaTime;
        while (this.physicsAccumulator >= this.physicsDt) {

            for (const obj of this.container.objects) {
                this.environment.influence(obj);
            }

            this.container.update(this.physicsDt);
            this.physicsAccumulator -= this.physicsDt;
        }

        // Draw relevant
        this.container.draw(this.context, deltaTime);
        this.hud.draw();

        this.previousTime = timestamp;
        requestAnimationFrame(this.run.bind(this));
    }

    private handleMouseMove(event: MouseEvent): void {
        this.mousePosition = new Vector2(event.clientX, event.clientY);
    }

    private handleMouseDown(event: MouseEvent): void {
        this.isMouseDown = true;
    }

    private handleMouseUp(event: MouseEvent): void {
        this.isMouseDown = false;
    }

}

export default App;