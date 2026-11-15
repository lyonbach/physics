import { Vector2 } from './types.js';
import { PhysicsObject } from './object.js';

class Environment {
    public gravity: Vector2;
    public airResistanceCoeff: number;

    constructor(gravity: Vector2=new Vector2(0.0, 0.0), airResistance: number = 0.0) {
        this.gravity = gravity;
        this.airResistanceCoeff = airResistance;
    }

    public influence(object: PhysicsObject): void {
        for (const point of object.points) {
            const gravityForce = this.gravity.multiply(point.mass);
            let resistanceMagnitude = point.velocity.length()**2 * this.airResistanceCoeff;
            const airResistanceForce = point.velocity.normalize().multiply(-resistanceMagnitude);
            point.environmentalForce = airResistanceForce;
            point.environmentalForce = point.environmentalForce.add(gravityForce);
        }
    }
}

class MoonEnvironment extends Environment {
    constructor() {
        super(new Vector2(0.0, 50), 0.0);
    }
}

class EarthEnvironment extends Environment {
    constructor() {
        super(new Vector2(0.0, 500), 0.0001);
    }
}

export { Environment, MoonEnvironment, EarthEnvironment };
