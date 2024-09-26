'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const newRobot = {};

  for (const keys in robot) {
    const values = robot[keys];

    if (newRobot[values]) {
      return null;
    }

    newRobot[values] = keys;
  }

  return newRobot;
}

module.exports = inverseRobot;
