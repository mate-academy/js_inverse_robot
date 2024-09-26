'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const result = {};

  for (const param in robot) {
    const key = robot[param];

    if (result.hasOwnProperty(key)) {
      return null;
    } else {
      result[key] = param;
    }
  }

  return result;
}

module.exports = inverseRobot;
