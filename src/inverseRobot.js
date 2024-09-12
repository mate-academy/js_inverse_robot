'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const result = {};

  for (const key in robot) {
    if (result.hasOwnProperty(robot[key])) {
      return null;
    }

    const inverseValue = robot[key];

    result[inverseValue] = key;
  }

  return result;
}

module.exports = inverseRobot;
