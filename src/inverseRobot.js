'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const res = {};

  for (const el in robot) {
    if (res[robot[el]] !== undefined) {
      return null;
    }
    res[robot[el]] = el;
  }

  return res;
}

module.exports = inverseRobot;
