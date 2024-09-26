'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const inversedRobot = {};

  for (const part in robot) {
    if (inversedRobot.hasOwnProperty(robot[part])) {
      return null;
    }

    inversedRobot[robot[part]] = part;
  }

  return inversedRobot;
}

module.exports = inverseRobot;
