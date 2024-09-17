'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const result = {};

  for (const key in robot) {
    result[robot[key]] = key;
  }

  const a = Object.keys(robot).length;
  const b = Object.keys(result).length;

  if (a > b) {
    return null;
  } else {
    return result;
  }
}

module.exports = inverseRobot;
