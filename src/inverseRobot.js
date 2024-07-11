'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const invert = {};

  for (const key in robot) {
    if (invert[robot[key]]) {
      return null;
    }

    invert[robot[key]] = key;
  }

  return invert;
}

module.exports = inverseRobot;
