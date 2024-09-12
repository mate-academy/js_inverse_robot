'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const robotCorrect = {};

  for (const key in robot) {
    robotCorrect[robot[key]] = key;
  }

  if (Object.keys(robot).length === Object.keys(robotCorrect).length) {
    return robotCorrect;
  }

  return null;
}

module.exports = inverseRobot;
