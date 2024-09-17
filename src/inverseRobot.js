'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const robotA = {};

  for (const key in robot) {
    if (robotA[robot[key]]) {
      return null;
    }
    robotA[robot[key]] = key;
  }

  return robotA;
}
module.exports = inverseRobot;
