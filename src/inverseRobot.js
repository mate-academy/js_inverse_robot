'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const newRobot = {};

  for (const char in robot) {
    if (newRobot.hasOwnProperty(robot[char])) {
      return null;
    }

    newRobot[robot[char]] = char;
  }

  return newRobot;
}

module.exports = inverseRobot;
