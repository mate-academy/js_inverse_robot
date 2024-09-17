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
    const keyOfResult = robot[key];

    if (!result[keyOfResult]) {
      result[keyOfResult] = key;
    } else {
      return null;
    }
  }

  return result;
}

module.exports = inverseRobot;
