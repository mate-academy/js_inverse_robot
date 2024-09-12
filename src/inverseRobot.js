'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const result = {};
  const sizeRob = Object.keys(robot).length;

  if (sizeRob < 1) {
    return result;
  }

  for (const key in robot) {
    if (robot[key] in result) {
      return null;
    }
    result[robot[key]] = key;
  }

  return result;
}

module.exports = inverseRobot;
