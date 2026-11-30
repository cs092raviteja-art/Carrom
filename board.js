const r = require("raylib");

const create = function (windowWidth, windowHeight) {
    return {
        x: 10,
        y: 10,
        width: windowWidth - 20,
        height: windowHeight - 20,
        color: { r: 151, g: 131, b: 108, a: 255 },
    };
};

const draw = function (board) {
    r.DrawRectangleRec(board, board.color);
};

module.exports = {
    create,
    draw,
};
