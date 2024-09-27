'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const result = {};

  for (const key in robot) {
    const keys = robot[key];
    const values = key;

    if (keys in result) {
      return null;
    } else {
      result[keys] = values;
    }
  }

  return result;
}

module.exports = inverseRobot;
