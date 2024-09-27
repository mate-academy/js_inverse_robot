'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const ret = {};

  const x = [...new Set(Object.values(robot))];

  if (Object.values(robot).length !== x.length) {
    return null;
  }

  for (const key in robot) {
    ret[robot[key]] = key;
  }

  return ret;
}

module.exports = inverseRobot;
