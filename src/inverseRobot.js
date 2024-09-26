'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const keys = Object.keys(robot);
  const values = Object.values(robot);
  const set = new Set(values);
  const newRobot = {};

  if (Object.values(robot).length > set.size) {
    return null;
  }

  for (let i = 0; i < keys.length; i++) {
    newRobot[values[i]] = keys[i];
  }

  return newRobot;
}

module.exports = inverseRobot;
