'use strict';

/*
 * @param {object} robot
 *
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const invertRobot = {};

  for (const key in robot) {
    const invertKey = robot[key];

    if (invertRobot[invertKey]) {
      return null;
    }

    invertRobot[invertKey] = key;
  }

  return invertRobot;
}

module.exports = inverseRobot;
