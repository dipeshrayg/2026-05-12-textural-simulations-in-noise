class Noise {
    constructor(seed) {
        this.gradients = {};
        this.memory = {};
        this.seed = seed;
    }

    random() {
        const x = Math.sin(this.seed++) * 10000;
        return x - Math.floor(x);
    }

    dotGridGradient(ix, iy, x, y) {
        const gradient = this.getGradient(ix, iy);

        const dx = x - ix;
        const dy = y - iy;

        return dx * gradient[0] + dy * gradient[1];
    }

    getGradient(x, y) {
        const key = `${x},${y}`;

        if (!this.gradients[key]) {
            const angle = this.random() * Math.PI * 2;
            this.gradients[key] = [Math.cos(angle), Math.sin(angle)];
        }

        return this.gradients[key];
    }

    lerp(a0, a1, w) {
        return (1 - w) * a0 + w * a1;
    }

    fade(t) {
        return t * t * t * (t * (t * 6 - 15) + 10);
    }

    perlin2(x, y) {
        const x0 = Math.floor(x);
        const x1 = x0 + 1;
        const y0 = Math.floor(y);
        const y1 = y0 + 1;

        const xi = x - x0;
        const yi = y - y0;

        const n00 = this.dotGridGradient(x0, y0, x, y);
        const n10 = this.dotGridGradient(x1, y0, x, y);
        const n01 = this.dotGridGradient(x0, y1, x, y);
        const n11 = this.dotGridGradient(x1, y1, x, y);

        const u = this.fade(xi);
        const v = this.fade(yi);

        const nx0 = this.lerp(n00, n10, u);
        const nx1 = this.lerp(n01, n11, u);

        return this.lerp(nx0, nx1, v);
    }
}

// Export the Noise class.
if (typeof module !== "undefined" && typeof module.exports !== "undefined") {
    module.exports = Noise;
}