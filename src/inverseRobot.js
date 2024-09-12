'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const inverseRobotNew = {};

  for (const key in robot) {
    if (inverseRobotNew.hasOwnProperty(robot[key])) {
      return null;
    }

    if (robot.hasOwnProperty(key)) {
      const newKey = robot[key];

      inverseRobotNew[newKey] = key;
    }
  }

  return inverseRobotNew;// write code here
}

module.exports = inverseRobot;
