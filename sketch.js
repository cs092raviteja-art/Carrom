const r = require("raylib");
const s = require("./striker");
const b = require("./board");

const setup = function () {
    const WIDTH = 500;
    const HEIGHT = 500;
    const TITLE = "Move circle";
    const FPS = 100;
    const striker = s.create();
    const board = b.create(WIDTH, HEIGHT);

    r.SetTraceLogLevel(r.LOG_WARNING);
    r.InitWindow(WIDTH, HEIGHT, TITLE);
    r.SetTargetFPS(FPS);

    return { WIDTH, HEIGHT, TITLE, FPS, striker, board };
};

const update = function (world) {
    const { striker, board } = world;
    const dt = r.GetFrameTime();

    s.update(striker, board, dt);
};

const draw = function (world) {
    const { striker, board } = world;

    r.BeginDrawing();
    r.ClearBackground(r.BLACK);
    b.draw(board);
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
