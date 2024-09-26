'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const returnRob = {};

  for (const key in robot) {
    const robotValue = robot[key];

    if (robotValue in returnRob) {
      return null;
    }

    returnRob[robotValue] = key;
  }

  return returnRob;
}

module.exports = inverseRobot;
