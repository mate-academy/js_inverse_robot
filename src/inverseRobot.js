'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const inversedRobot = {};
  const uniqueKeys = [];

  for (const key in robot) {
    if (uniqueKeys.includes(robot[key])) {
      return null;
    }

    uniqueKeys.push(robot[key]);
    inversedRobot[robot[key]] = key;
  }

  return inversedRobot;
}

module.exports = inverseRobot;
