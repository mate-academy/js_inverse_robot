'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const repairedRobot = {};

  for (const key in robot) {
    const correctKey = robot[key];
    const correctValue = key;

    if (repairedRobot[correctKey]) {
      return null;
    };

    repairedRobot[correctKey] = correctValue;
  }

  return repairedRobot;
}

module.exports = inverseRobot;
