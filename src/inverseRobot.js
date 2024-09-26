'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const result = {};

  for (const key in robot) {
    const currValue = robot[key];

    if (result.hasOwnProperty(currValue)) {
      return null;
    } else {
      result[currValue] = key;
    };
  }

  return result;
}

module.exports = inverseRobot;
