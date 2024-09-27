'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const repairedRobot = {};

  for (const key in robot) {
    const actualKey = robot[key];
    const actualValue = key;

    if (repairedRobot[actualKey] !== undefined) {
      return null;
    }

    repairedRobot[actualKey] = actualValue;
  }

  return repairedRobot;
}

module.exports = inverseRobot;
