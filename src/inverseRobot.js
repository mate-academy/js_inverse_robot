'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const inverseNewRobot = {};

  for (const key in robot) {
    const val = robot[key];
    const newKey = val;

    if (newKey in inverseNewRobot) {
      return null;
    }
    inverseNewRobot[newKey] = key.toString();
  }

  return inverseNewRobot;
}

module.exports = inverseRobot;
