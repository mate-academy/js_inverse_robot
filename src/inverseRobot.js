'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const keys = Object.keys(robot);
  const values = Object.values(robot);
  const invertedRobot = {};

  for (let i = 0; i < keys.length; i++) {
    if (invertedRobot[values[i]]) {
      return null;
    }
    invertedRobot[values[i]] = keys[i];
  }

  return invertedRobot;
}

module.exports = inverseRobot;
