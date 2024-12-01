'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const inversedRobot = {};

  for (const value in robot) {
    if (inversedRobot.hasOwnProperty(robot[value])) {
      return null;
    }
    inversedRobot[robot[value]] = value;
  }

  return inversedRobot;
}

module.exports = inverseRobot;
