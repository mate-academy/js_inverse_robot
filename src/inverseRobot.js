'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const rightRobot = {};

  for (const key in robot) {
    if (!rightRobot[robot[key]]) {
      rightRobot[robot[key]] = key;
    } else {
      return null;
    }
  }

  return rightRobot;
}

module.exports = inverseRobot;
