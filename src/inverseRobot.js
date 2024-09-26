'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const ret = {};

  for (const key in robot) {
    if (ret[robot[key]]) {
      return null;
    } else {
      ret[robot[key]] = key;
    }
  }

  return ret;
}

module.exports = inverseRobot;
