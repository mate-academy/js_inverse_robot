'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const copy = {};

  for (const x in robot) {
    if (copy.hasOwnProperty(robot[x])) {
      return null;
    }
    copy[robot[x]] = x;
  }

  return copy;
}

module.exports = inverseRobot;
