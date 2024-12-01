'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const inverse = {};

  for (const key in robot) {
    const robotKey = robot[key];

    if (inverse.hasOwnProperty(robotKey)) {
      return null;
    }

    inverse[robotKey] = key;
  }

  return inverse;
}

module.exports = inverseRobot;
