'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const newRobot = {};

  for (const key in robot) {
    const change = robot[key];

    newRobot[change] = key;
  }

  if (Object.keys(newRobot).length !== Object.keys(robot).length) {
    return null;
  }

  return newRobot;
}

module.exports = inverseRobot;
