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
    } else {
      rightRobot[robot[key]] = key;
    }
  }

  return rightRobot;
}

module.exports = inverseRobot;
