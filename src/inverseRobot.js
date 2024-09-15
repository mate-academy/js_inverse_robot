'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const newRobot = {};

  for (const p in robot) {
    if (newRobot.hasOwnProperty(robot[p])) {
      return null;
    }

    newRobot[robot[p]] = p;
  }

  return newRobot;
}

module.exports = inverseRobot;
