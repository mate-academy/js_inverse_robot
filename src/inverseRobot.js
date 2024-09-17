'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const tobor = {};

  for (const key in robot) {
    if (tobor.hasOwnProperty(robot[key])) {
      return null;
    } else {
      tobor[robot[key]] = key;
    }
  }

  return tobor;
}

module.exports = inverseRobot;
