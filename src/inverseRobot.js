'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const result = {};

  for (const key in robot) {
    const values = robot[key];

    if (!result[values]) {
      result[values] = key;
    } else {
      return null;
    }
  }

  return result;
}

module.exports = inverseRobot;
