'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  return Object.entries(robot).reduce(
    (accumulator, [key, value]) =>
      !accumulator || accumulator[value]
        ? null
        : Object.assign(accumulator, { [value]: key })
    , {}
  );
}

module.exports = inverseRobot;
