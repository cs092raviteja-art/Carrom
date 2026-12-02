const r = require("raylib");

const create = function (windowWidth, windowHeight) {
    const borderWidth = 100;
    return {
        x: borderWidth,
        y: borderWidth,
        width: windowWidth - borderWidth * 2,
        height: windowHeight - borderWidth * 2,
        color: { r: 244, g: 210, b: 169, a: 255 },
    };
};

const draw = function (board) {
    r.DrawRectangleRec(board, board.color);
};

module.exports = {
    create,
    draw,
};
