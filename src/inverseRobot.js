'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const a = {};

  for (const key in robot) {
    if (a.hasOwnProperty(robot[key])) {
      return null;
    }
    a[robot[key]] = key;
  }

  return a;
}

module.exports = inverseRobot;
