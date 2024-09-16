'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const inverseRobotObject = {};

  for (const key in robot) {
    if (!inverseRobotObject[robot[key]]) {
      inverseRobotObject[robot[key]] = key;
    } else {
      return null;
    }
  }

  return inverseRobotObject;
}

module.exports = inverseRobot;
