'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const inversedRobot = {};

  for (const key in robot) {
    if (inversedRobot.hasOwnProperty(robot[key])) {
      return null;
    }

    const currentValue = robot[key];

    inversedRobot[currentValue] = key;
  }

  return inversedRobot;
}

module.exports = inverseRobot;
