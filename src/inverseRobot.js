'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here

  const repairedRobot = {};

  for (const key in robot) {
    if (!repairedRobot.hasOwnProperty(robot[key])) {
      repairedRobot[robot[key]] = key;
    } else {
      return null;
    }
  }

  return repairedRobot;
}

module.exports = inverseRobot;
