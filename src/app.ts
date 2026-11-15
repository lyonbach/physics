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

    private isMouseDown: boolean = false;
    private mousePosition: Vector2 | null = null;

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
            1,
            "p1"
        );
        
        const p2 = new Point(
            this.screenWidth / 2 + 100,
            this.screenHeight / 2 - 100,
            1,
            "p2"
        );

        const p3 = new Point(
            this.screenWidth / 2 + 100,
            this.screenHeight / 2 + 100,
            1,
            "p3"
        );

        const p4 = new Point(
            this.screenWidth / 2 - 100,
            this.screenHeight / 2 + 100,
            1,
            "p4"
        );

        const p5 = new Point(
            this.screenWidth / 2,
            this.screenHeight / 2,
            1,
            "p5"
        );

        const e1 = new Edge(p1, p2, 1000, "e1");
        const e2 = new Edge(p2, p3, 1000, "e2");
        const e3 = new Edge(p3, p4, 1000, "e3");
        const e4 = new Edge(p4, p1, 1000, "e4");
        const e5 = new Edge(p1, p5, 1000, "e5");
        const e6 = new Edge(p2, p5, 1000, "e6");
        const e7 = new Edge(p3, p5, 1000, "e7");
        const e8 = new Edge(p4, p5, 1000, "e8");
        const obj1 = new PhysicsObject([p1, p2, p3, p4, p5], [e1, e2, e3, e4, e5, e6, e7, e8]);

        this.container.objects.push(obj1);
        // 

        this.hud = new Hud(this.context, this.container);

        window.addEventListener("resize", this.resizeCanvas.bind(this));
        window.addEventListener("mousemove", this.handleMouseMove.bind(this));
        window.addEventListener("mousedown", this.handleMouseDown.bind(this));
        window.addEventListener("mouseup", this.handleMouseUp.bind(this));
        // window.addEventListener("keydown", this.handleKeyDown.bind(this));
        // window.addEventListener("keyup", this.handleKeyUp.bind(this));
        // window.addEventListener("mousemove", this.handleMouseMove.bind(this));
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
        
        if (this.isMouseDown && this.mousePosition !== null) {
            this.__applySomeForce();
        }
        
        this.container.update(deltaTime);
        this.container.draw(this.context, deltaTime);
        this.hud.draw();
        this.previousTime = timestamp;
        requestAnimationFrame(this.run.bind(this));
    }

    // private handleKeyDown(event: KeyboardEvent): void {
    // }

    // private handleKeyUp(event: KeyboardEvent): void {
    //     if (event.key === "w") {
    //         this.container.objects[0].points[0].edges.forEach(edge => {
    //             console.log(edge);
    //         });
    //     }
    // }


    private handleMouseMove(event: MouseEvent): void {
        this.mousePosition = new Vector2(event.clientX, event.clientY);
    }

    private handleMouseDown(event: MouseEvent): void {
        this.isMouseDown = true;
    }

    private handleMouseUp(event: MouseEvent): void {
        this.isMouseDown = false;
        const poi = this.container.objects[0].points[0];
        this.container.applyForce(new Vector2(0, 0), [poi]);
    }

    private __applySomeForce(): void {
        const poi = this.container.objects[0].points[0];
        const centerX = poi.x;
        const centerY = poi.y;
        if (!this.mousePosition) {
            return;
        }
        const mouseX = this.mousePosition.x;
        const mouseY = this.mousePosition.y;

        const forceVec = new Vector2(mouseX - centerX, mouseY - centerY);
        this.container.applyForce(forceVec.multiply(5), [poi]);
    }

}

export default App;