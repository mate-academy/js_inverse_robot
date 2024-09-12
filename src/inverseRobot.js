'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  let inverted = {};

  for (const n in robot) {
    if (robot[n] in inverted) {
      inverted = null;

      return inverted;
    }

    inverted[robot[n]] = n;
  }

  return inverted;
}

module.exports = inverseRobot;
