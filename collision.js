const hasCollidedVertically = function (board, circle) {
    return (
        circle.x + circle.radius >= board.width + board.x ||
        circle.x - circle.radius <= board.x
    );
};

const hasCollidedHorizontally = (board, circle) => {
    return (
        circle.y + circle.radius >= board.height + board.y ||
        circle.y - circle.radius <= board.y
    );
};
module.exports = {
    hasCollidedVertically,
    hasCollidedHorizontally,    
};
