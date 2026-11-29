const r = require('raylib')

const setup = function () {
    const WIDTH = 500;
    const HEIGHT = 500;
    const TITLE = 'Move circle';
    const FPS = 100;
    const direction = 30 * (Math.PI / 180);
    const magnitude = 100;
    const velocity = {
        x: magnitude * Math.cos(direction),
        y: magnitude * Math.sin(direction),
    }
    const striker = {
        x: 0,
        y: 0,
        radius: 25,
        velocity,
    }

    r.SetTraceLogLevel(r.LOG_WARNING);
    r.InitWindow(WIDTH, HEIGHT, TITLE);
    r.SetTargetFPS(FPS);

    return { WIDTH, HEIGHT, TITLE, FPS, striker }
}

const update = function (world) {
    const { striker } = world;
    const { velocity } = striker;
    const dt = r.GetFrameTime();

    striker.x += velocity.x * dt;
    striker.y += velocity.y * dt;

}

const draw = function (world) {
    const { striker } = world

    r.BeginDrawing();
    r.ClearBackground(r.WHITE);

    r.DrawCircleV(striker, striker.radius, r.MAROON);

    r.EndDrawing();

}

const loop = function (world) {
    while (!r.WindowShouldClose()) {
        update(world)
        draw(world);
    }
}

module.exports = {
    setup,
    loop,
}

