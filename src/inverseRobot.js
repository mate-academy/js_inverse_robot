'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const keys = Object.keys(robot);
  const values = Object.values(robot);

  const robotNew = {};

  for (let i = 0; i < keys.length; i++) {
    if (robotNew[values[i]]) {
      return null;
    }
    robotNew[values[i]] = keys[i];
  }

  return robotNew;
}

module.exports = inverseRobot;
