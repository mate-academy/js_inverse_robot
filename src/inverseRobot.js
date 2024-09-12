'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const result = {};

  for (const key in robot) {
    const value = key;

    if (robot[key] in result) {
      return null;
    }
    result[robot[key]] = value;
  }

  return result;
};

module.exports = inverseRobot;
