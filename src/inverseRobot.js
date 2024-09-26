'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const changed = {};

  for (const key in robot) {
    if (changed.hasOwnProperty(robot[key])) {
      return null;
    }
    changed[robot[key]] = key;
  }

  return changed;
}

module.exports = inverseRobot;
