'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const reversedRobot = {};

  for (const part in robot) {
    if (reversedRobot.hasOwnProperty(robot[part])) {
      return null;
    }
    reversedRobot[robot[part]] = part;
  }

  return reversedRobot;
}

module.exports = inverseRobot;
