'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const inversingRobot = {};

  for (const key in robot) {
    if (robot[key] in inversingRobot) {
      return null;
    }
    inversingRobot[robot[key]] = key;
  }

  return inversingRobot;
}

module.exports = inverseRobot;
