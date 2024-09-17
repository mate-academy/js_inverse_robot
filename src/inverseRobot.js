'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const robotReverce = {};

  for (const char in robot) {
    if (robotReverce.hasOwnProperty(robot[char])) {
      return null;
    }

    robotReverce[robot[char]] = char;
  }

  return robotReverce;
}

module.exports = inverseRobot;
