'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const robotInversus = {};

  for (const keys in robot) {
    if (robot[keys] in robotInversus) {
      return null;
    }

    robotInversus[robot[keys]] = keys;
  }

  return robotInversus;
}

module.exports = inverseRobot;
