'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const copiedRobot = {};

  for (const part in robot) {
    if (copiedRobot.hasOwnProperty(robot[part])) {
      return null;
    }
    copiedRobot[robot[part]] = part;
  }

  return copiedRobot;
}

module.exports = inverseRobot;
