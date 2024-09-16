'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here

  // write code here
  const newRobot = {};

  for (const keys in robot) {
    newRobot[robot[keys]] = keys;
  }

  if (Object.keys(robot).length !== Object.keys(newRobot).length) {
    return null;
  }

  return newRobot;
}

module.exports = inverseRobot;
