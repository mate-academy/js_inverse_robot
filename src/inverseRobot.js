'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const result = {};

  for (const key in robot) {
    result[robot[key]] = key;
  }

  if (Object.keys(robot).length !== Object.keys(result).length) {
    return null;
  }

  return result;
}

module.exports = inverseRobot;
