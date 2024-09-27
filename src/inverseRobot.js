'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const robotEntries = Object.entries(robot);
  const repairedRobot = {};

  for (const keyValue of robotEntries) {
    if (keyValue[1] in repairedRobot) {
      return null;
    }
    repairedRobot[keyValue[1]] = keyValue[0];
  }

  return repairedRobot;
}

module.exports = inverseRobot;
