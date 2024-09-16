'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const keys = Object.keys(robot);
  const values = Object.values(robot);
  const newRobot = {};

  for (let i = keys.length - 1; i >= 0; i--) {
    if (!newRobot[values[i]]) {
      newRobot[values[i]] = keys[i];
    } else {
      return null;
    }
  }

  return newRobot;
}

module.exports = inverseRobot;
