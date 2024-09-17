'use strict';

/*
 * @param {object} robot
 *
 * @return {object}
*/

function inverseRobot(robot) {
  const fixxedRobot = {};

  for (const key in robot) {
    if (fixxedRobot.hasOwnProperty(robot[key])) {
      return null;
    }

    fixxedRobot[robot[key]] = key;
  }

  return fixxedRobot;
}

module.exports = inverseRobot;
