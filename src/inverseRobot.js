'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const fixedRobot = {};

  for (const key in robot) {
    const tempValue = robot[key];

    if (fixedRobot.hasOwnProperty(tempValue)) {
      return null;
    }

    fixedRobot[tempValue] = key;
  }

  return fixedRobot;
}

module.exports = inverseRobot;
