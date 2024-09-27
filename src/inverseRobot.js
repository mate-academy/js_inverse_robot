'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const result = {};

  for (const keys in robot) {
    result[robot[keys]] = keys;
  }

  if (Object.keys(result).length !== Object.keys(robot).length) {
    return null;
  }

  return result;
}

module.exports = inverseRobot;
