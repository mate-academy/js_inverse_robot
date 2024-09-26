'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const invRobot = {};

  for (const char in robot) {
    const newKey = robot[char];

    if (invRobot[newKey]) {
      return null;
    }

    invRobot[newKey] = char;
  }

  return invRobot;
}

module.exports = inverseRobot;
