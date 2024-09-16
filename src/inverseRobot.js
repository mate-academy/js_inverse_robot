'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const newRobot = {};

  for (const r in robot) {
    if (newRobot[robot[r]]) {
      return null;
    }

    newRobot[robot[r]] = r;
  }

  return newRobot;
}

module.exports = inverseRobot;
