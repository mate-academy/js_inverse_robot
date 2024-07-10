'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const mirrorRobot = {};

  for (const keys in robot) {
    if (!mirrorRobot.hasOwnProperty(robot[keys])) {
      mirrorRobot[robot[keys]] = keys;
    } else {
      return null;
    }
  }

  return mirrorRobot;
}

module.exports = inverseRobot;
