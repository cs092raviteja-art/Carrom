const r = require("raylib");
const c = require("./collision");

const create = function () {
    const angle = 42 * (Math.PI / 180);
    const magnitude = 300;
    const velocity = {
        x: magnitude * Math.cos(angle),
        y: magnitude * Math.sin(angle),
    };

    return {
        x: 250,
        y: 250,
        radius: 10,
        color: { r: 244, g: 63, b: 50, a: 255 },
        angle,
        magnitude,
        velocity,
    };
};

const update = function (striker, board, dt) {
    const { velocity } = striker;
    if (c.hasCollidedVertically(board, striker)) {
        velocity.x = -velocity.x;
    }

    if (c.hasCollidedHorizontally(board, striker)) {
        velocity.y = -velocity.y;
    }

    striker.x += velocity.x * dt;
    striker.y += velocity.y * dt;
};

const draw = function (striker) {
    r.DrawCircleV(striker, striker.radius, striker.color);
};

module.exports = {
    create,
    update,
    draw,
};
