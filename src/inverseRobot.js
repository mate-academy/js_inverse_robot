'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const ret = {};

  for (const key in robot) {
    if (robot[key] in ret) {
      return null;
    }
    ret[robot[key]] = key;
  }

  return ret;
}

module.exports = inverseRobot;
