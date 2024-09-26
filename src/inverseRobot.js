'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const changedRobot = {};

  for (const key in robot) {
    if (changedRobot[robot[key]]) {
      return null;
    }

    changedRobot[robot[key]] = key;
  }

  return changedRobot;
}

module.exports = inverseRobot;
