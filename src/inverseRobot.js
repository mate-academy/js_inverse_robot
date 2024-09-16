'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const res = Object.fromEntries(
    Object.entries(robot).map(([key, value]) => [value, key]));

  if (Object.keys(res).length < Object.values(robot).length) {
    return null;
  }

  return res;
}

module.exports = inverseRobot;
