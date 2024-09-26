'use strict';

/*
 * @param {object} robot
 *
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const mirror = {};

  for (const key in robot) {
    if (mirror.hasOwnProperty(robot[key])) {
      return null;
    }
    mirror[robot[key]] = key;
  }

  return mirror;
}

module.exports = inverseRobot;
