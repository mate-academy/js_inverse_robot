'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const robotRestructuring = {};

  for (const key in robot) {
    if (robotRestructuring[robot[key]]) {
      return null;
    }
    robotRestructuring[robot[key]] = key;
  }

  return robotRestructuring;
}

module.exports = inverseRobot;
