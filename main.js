const { setup, loop } = require("./sketch");

const main = function () {
    const world = setup();
    loop(world);
}

main();