'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const newRobot = {};

  for (const part in robot) {
    if (newRobot.hasOwnProperty(robot[part])) {
      return null;
    }

    newRobot[robot[part]] = part;
  }

  return newRobot;
}

module.exports = inverseRobot;
