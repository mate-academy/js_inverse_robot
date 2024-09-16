'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const robotSam = {};

  for (const key in robot) {
    if (robotSam.hasOwnProperty(robot[key])) {
      return null;
    }
    robotSam[robot[key]] = key;
  }

  return robotSam;
}

module.exports = inverseRobot;
