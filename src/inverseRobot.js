'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const inverseSettings = {};

  for (const key in robot) {
    inverseSettings[robot[key]] = key;
  }

  if (Object.keys(robot).length !== Object.keys(inverseSettings).length) {
    return null;
  }

  return inverseSettings;
}

module.exports = inverseRobot;
