'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  // write code here
  let newRobot = {};

  for (const key in robot) {
    newRobot[robot[key]] = key;
  }

  if (Object.keys(newRobot).length !== Object.keys(robot).length) {
    newRobot = null;

    return newRobot;
  }

  return newRobot;
}

module.exports = inverseRobot;
