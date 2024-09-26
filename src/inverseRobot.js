'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here

  const inverse = {};

  for (const detail in robot) {
    if (inverse.hasOwnProperty(robot[detail])) {
      return null;
    }

    inverse[robot[detail]] = detail;
  }

  return inverse;
}

module.exports = inverseRobot;
