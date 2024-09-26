'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const rightRobot = {};

  for (const key in robot) {
    if (robot[key] in rightRobot) {
      return null;
    }
    rightRobot[robot[key]] = key;
  }

  return rightRobot;
}

module.exports = inverseRobot;
