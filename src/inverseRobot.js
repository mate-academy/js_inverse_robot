'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const result = {};

  for (const char in robot) {
    if (result[robot[char]] === undefined) {
      result[robot[char]] = char;
    } else {
      return null;
    }
  }

  return result;
}

module.exports = inverseRobot;
