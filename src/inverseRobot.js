'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const repairedRobot = {};

  for (const part in robot) {
    if (repairedRobot.hasOwnProperty(robot[part])) {
      return null;
    } else {
      repairedRobot[robot[part]] = part;
    }
  }

  return repairedRobot;
}

module.exports = inverseRobot;
