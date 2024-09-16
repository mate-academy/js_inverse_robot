'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const inversingRobot = {};

  for (const key in robot) {
    const value = robot[key];

    if (inversingRobot.hasOwnProperty(value)) {
      return null;
    }
    inversingRobot[value] = key;
  }

  return inversingRobot;
}

module.exports = inverseRobot;
