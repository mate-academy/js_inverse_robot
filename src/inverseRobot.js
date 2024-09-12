'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const correctRobot = {};

  for (const key in robot) {
    if (correctRobot.hasOwnProperty(robot[key])) {
      return null;
    } else {
      correctRobot[robot[key]] = key;
    }
  }

  return correctRobot;
}

module.exports = inverseRobot;
