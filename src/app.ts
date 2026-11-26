import { Container } from './container.js';
import Hud from './hud.js';
import { Vector2 } from './types.js';
import { Square, Triangle } from './object.js';
import { EarthEnvironment, Environment, MoonEnvironment } from './environment.js';
import { CollisionChecker } from './collision.js';

class App {
    private previousTime: number | null;
    private context: CanvasRenderingContext2D;
    private container: Container;
    private environment: Environment;
    private hud: Hud;
    private screenWidth!: number;
    private screenHeight!: number;
    private collisionChecker: CollisionChecker;

    private isMouseDown: boolean = false;
    private mousePosition: Vector2 | null = null;

    private physicsAccumulator: number = 0;
    private physicsDt: number = 1 / 240;

    constructor(context: CanvasRenderingContext2D) {
        this.context = context;
        this.resizeCanvas();
        this.previousTime = null;

        this.container = new Container(new Vector2(0, 0), this.screenWidth, this.screenHeight);
        this.collisionChecker = new CollisionChecker(this.container);

        const position = new Vector2(this.screenWidth / 2, this.screenHeight / 2);
        var triangle = new Triangle(position, 10, 10000, 20, 100);
        var square = new Square(position, 10, 5000, 20, 100);
        this.container.objects.push(triangle);
        this.container.objects.push(square);

        this.environment = new MoonEnvironment();
        this.hud = new Hud(this.context, this.container);

        window.addEventListener("resize", this.resizeCanvas.bind(this));
        window.addEventListener("mousemove", this.handleMouseMove.bind(this));
        window.addEventListener("mousedown", this.handleMouseDown.bind(this));
        window.addEventListener("mouseup", this.handleMouseUp.bind(this));
        window.addEventListener("keyup", this.handleKeyUp.bind(this));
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

            this.container.update(this.physicsDt);
            for (const obj of this.container.objects) {
                this.environment.influence(obj);
                const result = this.collisionChecker.checkCollisionWithContainer(this.container, obj);
                if (result.any()) {
                    result.debug();
                    const dampFactor = 0.8;
                    for (const point of result.left) {
                        point.x = Math.max(point.x, this.container.leftExtreme);
                        point.velocity.x = point.velocity.multiply(-dampFactor).x;
                    }
                    for (const point of result.right) {
                        point.x = Math.min(point.x, this.container.rightExtreme);
                        point.velocity.x = point.velocity.multiply(-dampFactor).x;
                    }
                    for (const point of result.top) {
                        point.y = Math.max(point.y, this.container.topExtreme);
                        point.velocity.y = point.velocity.multiply(-dampFactor).y;
                    }
                    for (const point of result.bottom) {
                        point.y = Math.min(point.y, this.container.bottomExtreme);
                        if (Math.abs(point.velocity.y) < 0.01) {
                            point.velocity.y = new Vector2(0, 0).y;
                        } else {
                            point.velocity.y = point.velocity.multiply(-dampFactor).y;
                        }
                    }
                }
            }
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

    private handleKeyUp(event: KeyboardEvent): void {
        let forceApplied = new Vector2(0, 0);
        const multiplier = 3000;
        const firstObject = this.container.objects[0];
        const poi = firstObject.points[0];
        if (event.key === "a" || event.key === "A") {
            forceApplied = new Vector2(-multiplier, 0);
            if (this.container.objects.length > 0) {
            }
        } else if (event.key === "d" || event.key === "D") {
            forceApplied = new Vector2(multiplier, 0);
            if (this.container.objects.length > 0) {
            }
        } else if (event.key === "w" || event.key === "W") {
            forceApplied = new Vector2(0, -multiplier);
            if (this.container.objects.length > 0) {
            }
        } else if (event.key === "s" || event.key === "S") {
            forceApplied = new Vector2(0, multiplier);
            if (this.container.objects.length > 0) {
            }
        } else if (event.key === "x" || event.key === "X") {
            forceApplied = new Vector2(0, 0);
            const currentForce = poi.force;
            poi.applyForce(currentForce.multiply(-1));
        }
        
        if ((forceApplied.x !== 0 || forceApplied.y !== 0) && this.container.objects.length > 0) {
            poi.applyForce(forceApplied);
        }
    }

}

export default App;