'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const reversed = {};

  for (const key in robot) {
    const value = robot[key];

    if (value in reversed) {
      return null;
    }

    reversed[value] = key;
  }

  return reversed;
}

module.exports = inverseRobot;
