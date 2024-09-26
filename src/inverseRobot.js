'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const newRobot = {};

  for (const i in robot) {
    if (newRobot.hasOwnProperty(robot[i])) {
      return null;
    }
    newRobot[robot[i]] = i;
  }

  return newRobot;
}

module.exports = inverseRobot;
