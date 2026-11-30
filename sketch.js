const r = require("raylib");
const s = require("./striker");

const setup = function () {
    const WIDTH = 500;
    const HEIGHT = 500;
    const TITLE = "Move circle";
    const FPS = 100;
    const striker = s.create();

    r.SetTraceLogLevel(r.LOG_WARNING);
    r.InitWindow(WIDTH, HEIGHT, TITLE);
    r.SetTargetFPS(FPS);

    return { WIDTH, HEIGHT, TITLE, FPS, striker };
};

const update = function (world) {
    const { striker } = world;
    const dt = r.GetFrameTime();

    s.update(striker, dt);
};

const draw = function (world) {
    const { striker } = world;

    r.BeginDrawing();
    r.ClearBackground(r.WHITE);
    s.draw(striker);
    r.EndDrawing();
};

const loop = function (world) {
    while (!r.WindowShouldClose()) {
        update(world);
        draw(world);
    }
};

module.exports = {
    setup,
    loop,
};
