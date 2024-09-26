'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  let result = {};

  for (const key in robot) {
    if (result.hasOwnProperty(robot[key])) {
      result = null;

      return result;
    } else {
      result[robot[key]] = key;
    }
  }

  return result;
}

module.exports = inverseRobot;
