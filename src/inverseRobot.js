'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const reversed = new Map(Object.entries(robot).map(k => k.reverse()));

  return reversed.size
    === Object.entries(robot).length ? Object.fromEntries(reversed) : null;
}

module.exports = inverseRobot;
