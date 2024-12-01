'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const newRobot = {};

  for (const value in robot) {
    if (newRobot[robot[value]]) {
      return null;
    }

    const key = robot[value];

    newRobot[key] = value;
  }

  return newRobot;
}

module.exports = inverseRobot;
