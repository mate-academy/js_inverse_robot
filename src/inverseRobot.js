'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const inversedRobot = {};

  for (const key in robot) {
    const prop = robot[key];

    if (inversedRobot.hasOwnProperty(prop)) {
      return null;
    }

    inversedRobot[prop] = key;
  }

  return inversedRobot;
}

module.exports = inverseRobot;
