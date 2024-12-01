'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const tobor = {};

  for (const i in robot) {
    if (tobor.hasOwnProperty(robot[i])) {
      return null;
    };

    tobor[robot[i]] = i;
  }

  return tobor;
}

module.exports = inverseRobot;
