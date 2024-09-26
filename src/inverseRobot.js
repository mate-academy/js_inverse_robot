'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here

  const changedRobot = {};

  for (const key in robot) {
    if (changedRobot.hasOwnProperty(robot[key])) {
      return null;
    }
    changedRobot[robot[key]] = key;
  }

  return changedRobot;
}

module.exports = inverseRobot;
