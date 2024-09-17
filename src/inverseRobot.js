'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const inverse = {};

  for (const item in robot) {
    if (inverse.hasOwnProperty(robot[item])) {
      return null;
    }

    inverse[robot[item]] = item;
  }

  return inverse;
}

module.exports = inverseRobot;
