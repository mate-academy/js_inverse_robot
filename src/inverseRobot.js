'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const inversed = {};

  for (const key in robot) {
    const swap = robot[key];

    if (inversed.hasOwnProperty(swap)) {
      return null;
    }

    inversed[swap] = key;
  }

  return inversed;
}

module.exports = inverseRobot;
