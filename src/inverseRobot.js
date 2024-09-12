'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const newRobot = {};

  for (const key in robot) {
    const value = key;
    const name = robot[key];

    if (newRobot[name]) {
      return null;
    }

    newRobot[name] = value;
  }

  return newRobot;
}

module.exports = inverseRobot;
