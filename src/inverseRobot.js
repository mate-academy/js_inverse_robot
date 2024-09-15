'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const newRobot = {};

  for (const char in robot) {
    if (robot[char] in newRobot) {
      return null;
    }

    newRobot[robot[char]] = char;
  }

  return newRobot;
}

module.exports = inverseRobot;
