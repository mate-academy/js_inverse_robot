'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const newRobot = {};

  for (const entries in robot) {
    if (newRobot.hasOwnProperty(robot[entries])) {
      return null;
    }
    newRobot[robot[entries]] = entries;
  }

  return newRobot;
}

module.exports = inverseRobot;
