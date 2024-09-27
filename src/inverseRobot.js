'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const res = {};

  for (const key in robot) {
    res[robot[key]] = key;
  }

  if (Object.keys(res).length !== Object.keys(robot).length) {
    return null;
  }

  return res;
}

module.exports = inverseRobot;
