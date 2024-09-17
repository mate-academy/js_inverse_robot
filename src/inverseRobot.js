'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const repairedRobot = {};

  for (const key in robot) {
    const restoredKey = robot[key];

    if (restoredKey in repairedRobot) {
      return null;
    }
    repairedRobot[restoredKey] = key;
  }

  return repairedRobot;
}

module.exports = inverseRobot;
