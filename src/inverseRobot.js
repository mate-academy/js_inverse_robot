'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const result = {};

  for (const [value, key] of Object.entries(robot)) {
    if (result.hasOwnProperty(key)) {
      return null;
    }

    result[key] = value;
  }

  return result;
}

module.exports = inverseRobot;
