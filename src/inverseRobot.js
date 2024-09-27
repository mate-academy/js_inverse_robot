'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const newRobot = {};

  for (const keys in robot) {
    if (newRobot[robot[keys]] !== undefined) {
      return null;
    }

    newRobot[robot[keys]] = keys;
  }

  return newRobot;
}

module.exports = inverseRobot;
