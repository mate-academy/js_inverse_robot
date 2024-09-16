'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const copy = {};

  for (const keys in robot) {
    if (copy[robot[keys]]) {
      return null;
    }

    copy[robot[keys]] = keys;
  }

  return copy;
}

module.exports = inverseRobot;
