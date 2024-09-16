'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  let newRobot = {};

  for (const key in robot) {
    newRobot[robot[key]] = key;
  }

  if (Object.keys(newRobot).length !== Object.keys(robot).length) {
    newRobot = null;
  }

  return newRobot;
}

module.exports = inverseRobot;
