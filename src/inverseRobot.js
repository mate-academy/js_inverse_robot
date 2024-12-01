'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here

  const inversed = {};

  for (const char in robot) {
    if (inversed[robot[char]]) {
      return null;
    }

    inversed[robot[char]] = char;
  }

  return inversed;
}

module.exports = inverseRobot;
