'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const result = {};

  for (const value in robot) {
    if (robot[value] in result) {
      return null;
    }

    const key = robot[value];

    result[key] = value;
  }

  return result;
}

module.exports = inverseRobot;
