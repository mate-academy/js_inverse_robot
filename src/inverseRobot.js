'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const inv = {};

  for (const key in robot) {
    if (inv[robot[key]]) {
      return null;
    };
    inv[robot[key]] = key;
  };

  return inv;
}

module.exports = inverseRobot;
