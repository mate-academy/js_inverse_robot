'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  const newRobot = {};

  for (const value in robot) {
    newRobot[robot[value]] = value;
  }

  if (Object.keys(newRobot).length < Object.keys(robot).length) {
    return null;
  }

  return newRobot;
}

module.exports = inverseRobot;
