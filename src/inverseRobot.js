'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const result = {};

  for (const element in robot) {
    if (robot[element] in result) {
      return null;
    }
    result[robot[element]] = element;
  }

  return result;
}

module.exports = inverseRobot;
