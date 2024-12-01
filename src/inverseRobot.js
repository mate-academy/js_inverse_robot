'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const robotResult = {};

  for (const key in robot) {
    const keyResult = robot[key];

    if (robotResult.hasOwnProperty(keyResult)) {
      return null;
    }

    robotResult[keyResult] = key;
  }

  return robotResult;
}

module.exports = inverseRobot;
