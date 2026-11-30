const r = require("raylib");

const create = function () {
    const direction = 270 * (Math.PI / 180);
    const magnitude = 100;
    const velocity = {
        x: magnitude * Math.cos(direction),
        y: magnitude * Math.sin(direction),
    };

    return {
        x: 250,
        y: 250,
        radius: 25,
        color: r.MAROON,
        velocity,
    };
};

const update = function (striker, dt) {
    const { velocity } = striker;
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
